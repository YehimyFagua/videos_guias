#!/usr/bin/env node
/**
 * QA Visual Stills Extractor
 * Generates PNG still frames for a Remotion composition in remotion/out/review/.
 *
 * Usage:
 *   node scripts/qa-stills.mjs <CompositionId> [--count 12] [--frames 0,30,60] [--duration 300]
 */
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '..');
const REMOTION_DIR = path.join(WORKSPACE_ROOT, 'remotion');
const REVIEW_DIR = path.join(REMOTION_DIR, 'out', 'review');

function parseArgs(argv) {
  let compositionId = null;
  let count = 12;
  let framesArg = null;
  let duration = null;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--count' && argv[i + 1]) {
      count = Number.parseInt(argv[i + 1], 10);
      i += 1;
    } else if (arg.startsWith('--count=')) {
      count = Number.parseInt(arg.slice('--count='.length), 10);
    } else if (arg === '--frames' && argv[i + 1]) {
      framesArg = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--frames=')) {
      framesArg = arg.slice('--frames='.length);
    } else if (arg === '--duration' && argv[i + 1]) {
      duration = Number.parseInt(argv[i + 1], 10);
      i += 1;
    } else if (arg.startsWith('--duration=')) {
      duration = Number.parseInt(arg.slice('--duration='.length), 10);
    } else if (!arg.startsWith('--') && !compositionId) {
      compositionId = arg;
    } else {
      throw new Error(`Argumento desconocido o inválido: ${arg}`);
    }
  }

  if (!compositionId) {
    throw new Error(
      'Uso: node scripts/qa-stills.mjs <CompositionId> [--count 12] [--frames 0,30,60] [--duration N]',
    );
  }
  if (!Number.isInteger(count) || count < 1) {
    throw new Error('--count debe ser un entero >= 1.');
  }
  if (duration !== null && (!Number.isInteger(duration) || duration < 1)) {
    throw new Error('--duration debe ser un entero >= 1.');
  }

  return {compositionId, count, framesArg, duration};
}

function getCompositionDuration(compositionId) {
  const output = execFileSync(
    'npx',
    ['remotion', 'compositions', 'src/index.ts'],
    {cwd: REMOTION_DIR, encoding: 'utf8'},
  );

  const rowRegex = /^\s*([^\s]+)\s+\d+(?:\.\d+)?\s+\d+x\d+\s+(\d+)\b/gm;
  for (const match of output.matchAll(rowRegex)) {
    if (match[1] === compositionId) {
      return Number.parseInt(match[2], 10);
    }
  }

  throw new Error(
    `No se encontró la composición "${compositionId}". Pasa --duration <frames> o verifica Root.tsx.`,
  );
}

function computeKeyFrames(duration, targetCount) {
  const maxFrame = Math.max(0, duration - 1);
  const effectiveCount = Math.min(targetCount, duration);

  if (effectiveCount === 1) {
    return [0];
  }

  const anchors = [
    0,
    Math.min(maxFrame, Math.max(0, duration - 2)),
    Math.round(maxFrame / 3),
    Math.round((maxFrame * 2) / 3),
    Math.round(maxFrame / 2),
  ];

  const selected = new Set();
  for (const frame of anchors) {
    if (selected.size < effectiveCount) {
      selected.add(frame);
    }
  }

  let steps = effectiveCount;
  while (selected.size < effectiveCount && steps <= duration * 2) {
    for (let i = 0; i < steps && selected.size < effectiveCount; i += 1) {
      const f = Math.round((i * maxFrame) / Math.max(1, steps - 1));
      selected.add(Math.min(maxFrame, Math.max(0, f)));
    }
    steps += 1;
  }

  return Array.from(selected).sort((a, b) => a - b);
}

function parseExplicitFrames(framesArg, duration) {
  const parsed = framesArg
    .split(',')
    .map((part) => Number.parseInt(part.trim(), 10))
    .filter((n) => Number.isInteger(n) && n >= 0);

  if (parsed.length === 0) {
    throw new Error('--frames no contiene números de frame válidos.');
  }

  const bounded =
    duration === null
      ? parsed
      : parsed.map((f) => Math.min(duration - 1, Math.max(0, f)));

  return Array.from(new Set(bounded)).sort((a, b) => a - b);
}

function main() {
  const {compositionId, count, framesArg, duration: cliDuration} = parseArgs(
    process.argv.slice(2),
  );

  const duration =
    cliDuration !== null
      ? cliDuration
      : framesArg !== null
        ? null
        : getCompositionDuration(compositionId);

  const frames =
    framesArg !== null
      ? parseExplicitFrames(framesArg, duration)
      : computeKeyFrames(duration, count);

  fs.mkdirSync(REVIEW_DIR, {recursive: true});

  console.log(
    `[qa-stills] ${compositionId}: generando ${frames.length} PNG en ${path.relative(WORKSPACE_ROOT, REVIEW_DIR)} (${frames.join(', ')})`,
  );

  const generated = [];
  for (const frame of frames) {
    const padded = String(frame).padStart(4, '0');
    const relOutput = path.join('out', 'review', `${compositionId}_f${padded}.png`);
    execFileSync(
      'npx',
      [
        'remotion',
        'still',
        'src/index.ts',
        compositionId,
        relOutput,
        `--frame=${frame}`,
        '--image-format=png',
        '--quiet',
      ],
      {cwd: REMOTION_DIR, stdio: 'inherit'},
    );
    generated.push(path.join(REVIEW_DIR, `${compositionId}_f${padded}.png`));
  }

  console.log(`[qa-stills] Listo: ${generated.length} capturas generadas.`);
}

try {
  main();
} catch (error) {
  console.error(`[qa-stills] Error: ${error.message}`);
  process.exit(1);
}
