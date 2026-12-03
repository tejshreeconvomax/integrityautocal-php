const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const root = 'E:/WP Projects Files/Integrity Auto Salon/Exterior Detailing';
const outputDir = path.resolve('compressed-exterior-detailing/images');

async function main() {
  const files = fs.readdirSync(root).filter((name) => /\.(jpe?g|png|heic)$/i.test(name));
  if (files.length !== 23) throw new Error(`Expected 23 source images, found ${files.length}`);
  const manifest = [];
  for (const name of files) {
    const source = path.join(root, name);
    const output = path.join(outputDir, path.parse(name).name + '.webp');
    const size = fs.statSync(output).size;
    const image = sharp(output);
    const metadata = await image.metadata();
    if (!size || size >= 1000000 || metadata.format !== 'webp' || !metadata.width || !metadata.height) throw new Error(`Invalid output: ${output}`);
    await image.raw().toBuffer();
    manifest.push({ source, output, size });
  }
  fs.writeFileSync(path.resolve('compressed-exterior-detailing/verified-images.json'), JSON.stringify(manifest, null, 2), { flag: 'wx' });
  console.log(`Verified and decoded ${manifest.length} WebP images under 1 MB.`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
