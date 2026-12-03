const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = 'E:/WP Projects Files/Integrity Auto Salon/Exterior Detailing/Videos';
const outputDir = path.resolve('compressed-exterior-detailing/videos');
const ffmpeg = path.resolve('.codex-media-deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const count = Number(process.argv[2]);
function probe(file) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
  const report = result.stderr || '';
  const m = report.match(/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m || !/Video:/.test(report)) throw new Error(`Unreadable video: ${file}`);
  return { duration: Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]), audio: /Audio:/.test(report) };
}
const files = fs.readdirSync(root).filter((name) => /\.(mov|m4v|avi|mkv)$/i.test(name));
if (!Number.isInteger(count) || count <= 0 || count > files.length) throw new Error('Invalid finished video count');
const manifest = [];
for (const name of files.slice(0, count)) {
  const source = path.join(root, name);
  const output = path.join(outputDir, path.parse(name).name + '.mp4');
  const size = fs.statSync(output).size;
  if (!size || size >= 2500000) throw new Error(`Invalid size for ${name}: ${size}`);
  const original = probe(source);
  const converted = probe(output);
  if (Math.abs(original.duration - converted.duration) > Math.max(0.5, original.duration * 0.01)) throw new Error(`Duration mismatch for ${name}`);
  if (original.audio && !converted.audio) throw new Error(`Audio missing for ${name}`);
  manifest.push({ source, output, size });
}
fs.writeFileSync(path.resolve(`compressed-exterior-detailing/verified-ready-videos-${Date.now()}.json`), JSON.stringify(manifest, null, 2), { flag: 'wx' });
console.log(`Verified ${manifest.length} finished videos under 2.5 MB.`);
