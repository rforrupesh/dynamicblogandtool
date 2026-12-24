// Packs the tool code: a small core (public/tools.min.js) plus chunks that load only when the user needs them
// (v-grid / v-viewer / v-big = the page view for the tool, v-zoom = the big page zoom).
import { transform } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const rd = f => readFileSync(new URL(`../src/tools/${f}`, import.meta.url), 'utf8');
const wr = (f, s) => writeFileSync(new URL(`../public/${f}`, import.meta.url), s);
const min = async code => (await transform(code, { minify: true, target: 'es2020' })).code;
const BUILD = Date.now().toString(36);
const core = [await min(rd('tools.js')), await min(rd('tools-view.js'))].join('\n').replaceAll('__BUILD__', BUILD);
wr('tools.min.js', core);
const sizes = [`tools.min.js ${(core.length / 1024).toFixed(1)} KB`];
for (const n of ['grid', 'viewer', 'big', 'zoom']) { const c = await min(rd(`v-${n}.js`)); wr(`v-${n}.min.js`, c); sizes.push(`v-${n} ${(c.length / 1024).toFixed(1)} KB`); }
console.log(sizes.join(' · '));
