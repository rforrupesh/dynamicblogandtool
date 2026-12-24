# UnificarPDF
Astro + GitHub Pages. `es` (Colombia) at `/`, other languages at `/<code>/`.
- Run: `npm install && npm run dev` (http://localhost:4321/) · Build: `npm run build`
- Languages: `src/i18n/config.mjs`, strings in `src/i18n/ui.ts` and `src/i18n/shell.ts` (missing keys fall back to English)
- Tools: `src/i18n/tools.ts` (es/en names; other languages fall back to en)
- Blog: `src/content/blog/<lang>/<slug>.md` (same slug in another language = translation)
- Look: `src/styles/proto.css` (from the prototype), behaviour in `public/app.js`, footer water in `public/footer-water.js`
- Deploy: push to `main`, then Settings > Pages > Source: GitHub Actions
- Address is automatic: without `public/CNAME` the site builds for `https://<user>.github.io/<repo>/` (read from the repo name). To use your domain later, copy `CNAME.example` to `public/CNAME`, push, and add the domain in Settings > Pages. Nothing else changes.
- Tools: real client-side code in `public/tools.js` (pdf-lib, pdf.js, JSZip, qpdf-wasm in `public/vendor/`). Files never leave the browser.
- Page previews and drag/click editing: `public/tools-view.js` (thumbnails, drag to reorder, select/delete/rotate, signature/crop/watermark placement)
- Tool source is in `src/tools/`; `npm run dev` / `npm run build` pack it into `public/tools.min.js` (scripts/bundle.mjs). `public/sw.js` caches the PDF engines on the device.
