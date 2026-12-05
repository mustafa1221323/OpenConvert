# OpenConvert

A free file converter that runs in your browser. Files are not uploaded.

## Tools
- Image convert and compress (PNG, JPG, WebP)
- Video convert, compress, and video to GIF
- Audio convert and extract (MP3, WAV, OGG, M4A, FLAC)
- Images to PDF, merge, split, PDF to images

## Publish on GitHub Pages
1. Create a public repository.
2. Upload `index.html`, `sw.js` and `README.md` to the root of the repository.
3. Open Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.

## Limits
Large videos can be slow or run out of memory. An internet connection is needed the first time. The libraries and media engine are then cached in the browser.

## Third-party libraries
Loaded from jsDelivr: ffmpeg.wasm, pdf-lib, PDF.js. Each keeps its own license.
