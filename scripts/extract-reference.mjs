#!/usr/bin/env node
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const WORKSPACE_ROOT = resolve(__dirname, '..');
const BIN_DIR = join(
  WORKSPACE_ROOT,
  'remotion',
  'node_modules',
  '@remotion',
  'compositor-linux-x64-gnu',
);
const FFMPEG = join(BIN_DIR, 'ffmpeg');
const FFPROBE = join(BIN_DIR, 'ffprobe');

function printHelp() {
  console.log(`Usage:
  node scripts/extract-reference.mjs <video-path> <folder-name> [--fps 2]

Options:
  --fps <number>   Frames per second to extract (default: 2)
  -h, --help       Show this help message

Outputs:
  references/<folder-name>/metadata.json
  references/<folder-name>/frames/frame_%04d.jpg`);
}

function parseFpsFraction(raw) {
  if (!raw || typeof raw !== 'string') return 0;
  if (raw.includes('/')) {
    const [num, den] = raw.split('/').map(Number);
    return den ? Number((num / den).toFixed(4)) : 0;
  }
  return Number(raw) || 0;
}

const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h') || args.length === 0) {
  printHelp();
  process.exit(args.length === 0 ? 1 : 0);
}

let fps = 2;
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--fps' && args[i + 1]) {
    fps = Number(args[++i]);
  } else if (!args[i].startsWith('--')) {
    positional.push(args[i]);
  }
}

if (positional.length < 2 || !Number.isFinite(fps) || fps <= 0) {
  printHelp();
  process.exit(1);
}

const videoPath = resolve(positional[0]);
const folderName = positional[1].replace(/[^a-zA-Z0-9._-]/g, '-');

if (!existsSync(videoPath)) {
  console.error(`Video not found: ${videoPath}`);
  process.exit(1);
}
if (!existsSync(FFMPEG) || !existsSync(FFPROBE)) {
  console.error(`Bundled ffmpeg/ffprobe not found in: ${BIN_DIR}`);
  process.exit(1);
}

const outDir = join(WORKSPACE_ROOT, 'references', folderName);
const framesDir = join(outDir, 'frames');
mkdirSync(framesDir, {recursive: true});

const probeRaw = execFileSync(
  FFPROBE,
  [
    '-v',
    'error',
    '-show_entries',
    'stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,duration:format=duration,size,format_name',
    '-of',
    'json',
    videoPath,
  ],
  {encoding: 'utf8'},
);

const parsed = JSON.parse(probeRaw);
const videoStream =
  (parsed.streams || []).find((s) => s.codec_type === 'video') || {};
const durationSec = Number(
  parsed.format?.duration || videoStream.duration || 0,
);

const metadata = {
  sourcePath: videoPath,
  folderName,
  extractedAt: new Date().toISOString(),
  extractionFps: fps,
  durationSeconds: Number(durationSec.toFixed(4)),
  width: Number(videoStream.width || 0),
  height: Number(videoStream.height || 0),
  fps: parseFpsFraction(videoStream.avg_frame_rate || videoStream.r_frame_rate),
  codec: videoStream.codec_name || 'unknown',
  sizeBytes: Number(parsed.format?.size || 0),
};

writeFileSync(
  join(outDir, 'metadata.json'),
  `${JSON.stringify(metadata, null, 2)}\n`,
);

execFileSync(
  FFMPEG,
  [
    '-y',
    '-i',
    videoPath,
    '-r',
    String(fps),
    '-q:v',
    '2',
    join(framesDir, 'frame_%04d.jpg'),
  ],
  {stdio: 'inherit'},
);

console.log(`Extracted metadata and frames to: ${outDir}`);
