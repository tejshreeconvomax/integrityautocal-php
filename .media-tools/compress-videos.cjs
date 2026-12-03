const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const source = 'E:/WP Projects Files/Integrity Auto Salon/Exterior Detailing/Videos';
const output = path.resolve('compressed-exterior-detailing/videos');
const work = path.resolve('compressed-exterior-detailing/.video-temp');
const ffmpeg = path.resolve('.codex-media-deps/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v9.0.2.exe');
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(work, { recursive: true });
const files = fs.readdirSync(source).filter((name) => /\.(mov|mp4|m4v|avi|mkv)$/i.test(name));
let failed = 0;

for (const [index, name] of files.entries()) {
  const input = path.join(source, name);
  const outputFile = path.join(output, `${path.parse(name).name}.mp4`);
  const log = path.join(work, `pass-${index}`);
  try {
    if (fs.existsSync(outputFile)) throw new Error('Output already exists');
    const probe = spawnSync(ffmpeg, ['-hide_banner', '-i', input], { encoding: 'utf8', maxBuffer: 4 * 1024 * 1024 });
    const report = probe.stderr || '';
    const match = report.match(/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/);
    if (!match || !/Video:/.test(report)) throw new Error('Could not determine duration or video stream');
    const duration = Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]);
    const audio = /Audio:/.test(report);
    const audioRate = audio ? 32000 : 0;
    const videoRate = Math.floor((2400000 * 8 * 0.94) / duration - audioRate);
    if (!Number.isFinite(videoRate) || videoRate < 12000) throw new Error('Video is too long to fit with a usable bitrate');
    const maxDimension = videoRate < 150000 ? 480 : 720;
    const filter = `scale=w='min(${maxDimension},iw)':h='min(${maxDimension},ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,fps=24`;
    const common = ['-hide_banner', '-loglevel', 'error', '-y', '-i', input, '-map', '0:v:0', '-vf', filter, '-c:v', 'libx264', '-preset', 'veryfast', '-b:v', String(videoRate), '-pix_fmt', 'yuv420p', '-threads', '2', '-passlogfile', log];
    const pass1 = spawnSync(ffmpeg, [...common, '-an', '-pass', '1', '-f', 'null', 'NUL'], { encoding: 'utf8' });
    if (pass1.status !== 0) throw new Error(`First pass failed: ${(pass1.stderr || '').slice(-500)}`);
    const pass2Args = [...common, '-pass', '2'];
    if (audio) pass2Args.push('-map', '0:a:0', '-c:a', 'aac', '-b:a', String(audioRate), '-ac', '1');
    else pass2Args.push('-an');
    pass2Args.push('-movflags', '+faststart', outputFile);
    const pass2 = spawnSync(ffmpeg, pass2Args, { encoding: 'utf8' });
    if (pass2.status !== 0) throw new Error(`Second pass failed: ${(pass2.stderr || '').slice(-500)}`);
    const size = fs.statSync(outputFile).size;
    if (size >= 2500000) throw new Error(`Output exceeds 2.5 MB: ${size} bytes`);
    console.log(`OK ${index + 1}/${files.length} ${name} -> ${size} bytes, ${duration}s`);
  } catch (error) {
    failed++;
    console.error(`FAILED ${index + 1}/${files.length} ${name}: ${error.message}`);
  }
}
console.log(`Videos: ${files.length - failed}/${files.length} completed`);
if (failed) process.exitCode = 1;
