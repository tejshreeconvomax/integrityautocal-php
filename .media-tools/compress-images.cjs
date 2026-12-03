const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const sharp = require('sharp');

const source = 'E:/WP Projects Files/Integrity Auto Salon/Exterior Detailing';
const output = path.resolve('compressed-exterior-detailing/images');
const temp = path.resolve('compressed-exterior-detailing/.image-temp');
const converter = 'C:/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/native/libheif/libheif/bin/heif-convert.exe';
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(temp, { recursive: true });

async function run() {
  const files = fs.readdirSync(source).filter((name) => /\.(jpe?g|png|heic|webp)$/i.test(name));
  let failed = 0;
  for (const name of files) {
    const base = path.parse(name).name;
    const input = path.join(source, name);
    const target = path.join(output, `${base}.webp`);
    const intermediate = path.join(temp, `${base}.jpg`);
    try {
      if (fs.existsSync(target)) throw new Error('Output already exists');
      if (/\.heic$/i.test(name)) execFileSync(converter, ['--quiet', '-q', '95', input, intermediate], { stdio: 'pipe' });
      const image = /\.heic$/i.test(name) ? intermediate : input;
      let data;
      for (const quality of [82, 72, 62, 52, 42]) {
        data = await sharp(image).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).webp({ quality }).toBuffer();
        if (data.length < 1000000) break;
      }
      if (data.length >= 1000000) data = await sharp(image).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).webp({ quality: 45 }).toBuffer();
      if (data.length >= 1000000) throw new Error('Could not reach size target');
      fs.writeFileSync(target, data, { flag: 'wx' });
      console.log(`OK ${name} -> ${data.length} bytes`);
    } catch (error) {
      failed++;
      console.error(`FAILED ${name}: ${error.message}`);
    }
  }
  console.log(`Images: ${files.length - failed}/${files.length} completed`);
  if (failed) process.exitCode = 1;
}
run();
