#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, "..");
const DEFAULT_AUDIO_DIR = path.join(WORKSPACE_ROOT, "assets", "audio");
const REMOTION_PUBLIC_AUDIO_DIR = path.join(WORKSPACE_ROOT, "remotion", "public", "audio");

function parseArgs(argv) {
  const args = {
    voice: "es-MX-JorgeNeural",
    rate: "+0%",
    pitch: "+0Hz",
    out: "voiceover",
    syncRemotion: true,
    listVoices: false,
    lang: "",
    text: "",
    file: "",
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--help" || flag === "-h") {
      args.help = true;
    } else if (flag === "--list-voices") {
      args.listVoices = true;
      if (argv[i + 1] && !argv[i + 1].startsWith("--")) {
        args.lang = argv[++i];
      }
    } else if (flag === "--no-sync") {
      args.syncRemotion = false;
    } else if (flag === "--text" && argv[i + 1]) {
      args.text = argv[++i];
    } else if (flag === "--file" && argv[i + 1]) {
      args.file = argv[++i];
    } else if (flag === "--out" && argv[i + 1]) {
      args.out = argv[++i];
    } else if (flag === "--voice" && argv[i + 1]) {
      args.voice = argv[++i];
    } else if (flag === "--rate" && argv[i + 1]) {
      args.rate = argv[++i];
    } else if (flag === "--pitch" && argv[i + 1]) {
      args.pitch = argv[++i];
    }
  }
  return args;
}

function printHelp() {
  console.log(`
Generador de voz neural gratis (Edge-TTS) + subtitulos Remotion (@remotion/captions)

Uso:
  node scripts/generate-voice.mjs --text "Tu guion aqui" --out mi-video
  node scripts/generate-voice.mjs --file guiones/mi-guion.txt --out mi-video --voice es-AR-TomasNeural --rate "+10%"
  node scripts/generate-voice.mjs --list-voices es

Opciones:
  --text <texto>     Texto a narrar
  --file <ruta>      Archivo .txt/.md con el guion
  --out <nombre>     Nombre base de salida (sin extension). Default: voiceover
  --voice <voz>      Voz neural (ej. es-MX-JorgeNeural, es-AR-TomasNeural, es-CO-SalomeNeural, en-US-AndrewMultilingualNeural)
  --rate <valor>     Velocidad (ej. "+10%", "-5%"). Default: "+0%"
  --pitch <valor>    Tono (ej. "+2Hz", "-2Hz"). Default: "+0Hz"
  --no-sync          No copiar a remotion/public/audio/
  --list-voices [xx] Lista voces disponibles (opcional: filtro por idioma, ej. es, en)
`);
}

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toRemotionCaptions(rawMetadataChunks) {
  const words = [];
  for (const chunk of rawMetadataChunks) {
    let parsed;
    try {
      parsed = JSON.parse(chunk);
    } catch {
      continue;
    }
    const items = parsed?.Metadata || [];
    for (const item of items) {
      if (item?.Type !== "WordBoundary") continue;
      const offsetTicks = item?.Data?.Offset ?? 0;
      const durationTicks = item?.Data?.Duration ?? 0;
      const wordText = item?.Data?.text?.Text ?? "";
      if (!wordText) continue;

      const startMs = Math.round(offsetTicks / 10000);
      const endMs = Math.round((offsetTicks + durationTicks) / 10000);
      words.push({
        text: words.length === 0 ? wordText : ` ${wordText}`,
        startMs,
        endMs,
        timestampMs: Math.round((startMs + endMs) / 2),
        confidence: null,
      });
    }
  }
  return words;
}

async function listVoices(langFilter) {
  const tts = new MsEdgeTTS();
  const voices = await tts.getVoices();
  const filtered = langFilter
    ? voices.filter((v) => v.Locale.toLowerCase().startsWith(langFilter.toLowerCase()))
    : voices;

  for (const v of filtered) {
    console.log(`${v.ShortName.padEnd(34)} | ${v.Gender.padEnd(7)} | ${v.Locale}`);
  }
}

async function synthesize(args) {
  let scriptText = args.text;
  if (!scriptText && args.file) {
    const resolvedFile = path.isAbsolute(args.file)
      ? args.file
      : path.resolve(process.cwd(), args.file);
    scriptText = fs.readFileSync(resolvedFile, "utf8").trim();
  }

  if (!scriptText) {
    printHelp();
    process.exit(1);
  }

  const tts = new MsEdgeTTS();
  await tts.setMetadata(args.voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {
    wordBoundaryEnabled: true,
  });

  const { audioStream, metadataStream } = tts.toStream(escapeXml(scriptText), {
    rate: args.rate,
    pitch: args.pitch,
  });

  const audioChunks = [];
  const metadataChunks = [];

  if (metadataStream) {
    metadataStream.on("data", (d) => metadataChunks.push(d.toString("utf8")));
  }

  await new Promise((resolve, reject) => {
    audioStream.on("data", (chunk) => audioChunks.push(chunk));
    audioStream.on("error", reject);
    audioStream.on("end", resolve);
  });

  tts.close();

  const audioBuffer = Buffer.concat(audioChunks);
  if (audioBuffer.length === 0) {
    throw new Error("No se recibio audio desde Edge-TTS.");
  }

  const captions = toRemotionCaptions(metadataChunks);
  const safeName = args.out.replace(/[^a-zA-Z0-9._-]/g, "-");

  fs.mkdirSync(DEFAULT_AUDIO_DIR, { recursive: true });
  const mp3Path = path.join(DEFAULT_AUDIO_DIR, `${safeName}.mp3`);
  const captionsPath = path.join(DEFAULT_AUDIO_DIR, `${safeName}.captions.json`);

  fs.writeFileSync(mp3Path, audioBuffer);
  fs.writeFileSync(captionsPath, JSON.stringify(captions, null, 2));

  console.log(`Audio guardado:     ${mp3Path} (${audioBuffer.length} bytes)`);
  console.log(`Subtitulos JSON:    ${captionsPath} (${captions.length} palabras)`);

  if (args.syncRemotion) {
    fs.mkdirSync(REMOTION_PUBLIC_AUDIO_DIR, { recursive: true });
    const remotionMp3 = path.join(REMOTION_PUBLIC_AUDIO_DIR, `${safeName}.mp3`);
    const remotionJson = path.join(REMOTION_PUBLIC_AUDIO_DIR, `${safeName}.captions.json`);
    fs.copyFileSync(mp3Path, remotionMp3);
    fs.copyFileSync(captionsPath, remotionJson);
    console.log(`Copiado a Remotion: ${remotionMp3}`);
    console.log(`                    ${remotionJson}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }
  if (args.listVoices) {
    await listVoices(args.lang);
    return;
  }
  await synthesize(args);
}

main().catch((err) => {
  console.error("Error generando voz:", err.message);
  process.exit(1);
});
