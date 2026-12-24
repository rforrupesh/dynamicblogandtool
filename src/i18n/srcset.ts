import fs from 'node:fs'; import path from 'node:path';
import { asset } from './asset';
// Only images processed by scripts/thumbs.mjs get a srcset; anything else is served as is.
export const srcset = (src: string) => {
  const m = src.match(/^\/?img\/blog\/([^/]+)\.\w+$/);
  if (!m) return undefined;
  const list = [480, 720].filter(w => fs.existsSync(path.join(process.cwd(), 'public/img/blog/r', `${m[1]}-${w}.webp`)))
    .map(w => `${encodeURI(asset(`/img/blog/r/${m[1]}-${w}.webp`))} ${w}w`);
  return list.length ? [...list, `${encodeURI(asset(src))} 1200w`].join(', ') : undefined;
};
