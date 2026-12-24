// Creates smaller WebP copies of blog images (public/img/blog/r/<name>-480.webp, -720.webp) for srcset.
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const dir = 'public/img/blog', out = path.join(dir, 'r');
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(dir)) {
  if (!/\.(webp|jpe?g|png)$/i.test(f)) continue;
  for (const w of [480, 720])
    await sharp(path.join(dir, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72 })
      .toFile(path.join(out, `${f.replace(/\.\w+$/, '')}-${w}.webp`));
}
