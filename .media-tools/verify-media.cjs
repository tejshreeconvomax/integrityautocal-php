const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const sharp = require('sharp');

const root = 'E:/WP Projects Files/Integrity Auto Salon/Exterior Detailing';
const resultRoot = path.resolve('compressed-exterior-detailing');
const ffmpeg = path.resolve('.codex-media-deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
const sources = [
  ...fs.readdirSync(root).filter((n) => /\.(jpe?g|png|heic|webp)$/i.test(n)).map((n) => ({ name: n, folder: 'images', limit: 1000000, ext: '.webp' })),
  ...fs.readdirSync(path.join(root, 'Videos')).filter((n) => /\.(mov|mp4|m4v|avi|mkv)$/i.test(n)).map((n) => ({ name: n, folder: 'videos', limit: 2500000, ext: '.mp4' })),
];
function probe(file) {
  const result = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
  const report = result.stderr || '';
  const m = report.match(/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/);
  if (!m || !/Video:/.test(report)) throw new Error('Unreadable video');
  return { duration: Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]), audio: /Audio:/.test(report) };
}
async function main() {
  let failures = 0;
  const manifest = [];
  for (const [index, item] of sources.entries()) {
    const source = path.join(root, item.folder === 'videos' ? 'Videos' : '', item.name);
    const output = path.join(resultRoot, item.folder, path.parse(item.name).name + item.ext);
    try {
      const size = fs.statSync(output).size;
      if (!size || size >= item.limit) throw new Error(`Invalid size: ${size}`);
      if (item.folder === 'images') {
        const info = await sharp(output).metadata();
        if (info.format !== 'webp' || !info.width || !info.height) throw new Error('Unreadable WebP');
      } else {
        const original = probe(source);
        const converted = probe(output);
        if (Math.abs(original.duration - converted.duration) > Math.max(0.5, original.duration * 0.01)) throw new Error(`Duration mismatch ${original.duration} vs ${converted.duration}`);
        if (original.audio && !converted.audio) throw new Error('Audio stream missing');
      }
      manifest.push({ source, output, size });
    } catch (error) {
      failures++;
      console.error(`FAILED ${item.name}: ${error.message}`);
    }
    if ((index + 1) % 20 === 0) console.log(`Checked ${index + 1}/${sources.length}`);
  }
  if (failures) { console.error(`${failures} item(s) failed verification`); process.exitCode = 1; return; }
  fs.writeFileSync(path.join(resultRoot, 'verified-manifest.json'), JSON.stringify(manifest, null, 2), { flag: 'wx' });
  console.log(`Verified ${manifest.length} items`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
