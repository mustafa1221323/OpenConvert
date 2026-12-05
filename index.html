<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>OpenConvert - free file converter</title>
<style>
*{box-sizing:border-box}
body{font:15px/1.5 system-ui,sans-serif;margin:0;background:#fbfaf7;color:#13231f}
header{display:flex;align-items:center;gap:10px;padding:14px 24px;border-bottom:1px solid #e7e3da;background:#fff;font-weight:800;font-size:20px}
header b{color:#0f766e}
.hero{background:#0f3d38;color:#fff;text-align:center;padding:40px 16px 88px}
h1{margin:0;font-size:32px}
.hero p{margin:6px 0 0;color:#a7d8cf}
main{max-width:820px;margin:-56px auto 40px;padding:0 16px}
.card{background:#fff;border-radius:20px;padding:20px;box-shadow:0 12px 32px #0f3d3822}
#drop{display:block;border:2px dashed #99c9bf;background:#f0f8f6;border-radius:14px;padding:40px 16px;text-align:center;cursor:pointer;font-weight:600}
#file{display:block;margin:14px auto 0;max-width:100%}
#file::file-selector-button{font:inherit;font-weight:700;background:#f59e0b;color:#1c1300;border:0;border-radius:99px;padding:12px 24px;margin-right:10px;cursor:pointer}
button,select{font:inherit;padding:10px 14px;border:1px solid #ddd8cd;border-radius:10px;background:#fff;color:inherit;cursor:pointer}
button:disabled{opacity:.5;cursor:wait}
.row{display:flex;gap:8px;margin-top:14px}
#go{flex:1;background:#0f766e;border-color:#0f766e;color:#fff;font-weight:700}
#list,#status{color:#5d6b67;word-break:break-all}
progress{width:100%;height:6px;accent-color:#0f766e}
h2{font-size:18px;margin:32px 0 12px}
#tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
#tools button{text-align:left;padding:16px}
#tools button.on{background:#0f766e;border-color:#0f766e;color:#fff;font-weight:700}
#out a{display:block;padding:12px;margin-top:8px;border:1px solid #99c9bf;border-radius:10px;color:#0f766e;word-break:break-all}
[hidden]{display:none!important}
</style>
</head>
<body>
<header><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="10" fill="#0f766e"/><path d="M8 13h16l-5-5M26 21H10l5 5" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Open<b>Convert</b></span></header>
<div class="hero"><h1>Convert your files for free</h1><p>No sign-up. Your files stay on your device.</p></div>
<main>
<div class="card">
<label id="drop">Drop files here or click to choose<br><input type="file" id="file" multiple></label>
<p id="list"></p>
<div class="row"><select id="fmt" aria-label="Output format"></select><button id="go">Convert</button></div>
<p id="status" role="status"></p>
<progress id="bar" max="1" value="0"></progress>
<div id="out"></div>
</div>
<h2>Choose a tool</h2>
<div id="tools"></div>
</main>

<script src="https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.11.6/dist/ffmpeg.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js"></script>
<script>
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
}
const $ = id => document.getElementById(id);
const TOOLS = {
  "Image convert": ["png","jpg","webp"],
  "Image compress": ["jpg","webp"],
  "Video convert": ["mp4","webm","mov","mkv","avi"],
  "Video compress": ["mp4"],
  "Video to GIF": ["gif"],
  "Audio convert / extract": ["mp3","wav","ogg","m4a","flac"],
  "Images to PDF": ["pdf"],
  "Merge PDF": ["pdf"],
  "Split PDF": ["pdf"],
  "PDF to images": ["png","jpg"]
};
const MIME = {png:"image/png",jpg:"image/jpeg",webp:"image/webp",pdf:"application/pdf",gif:"image/gif"};
let tool, files = [], ff, results = [], failed = [], used = new Set();

for (const name of Object.keys(TOOLS)) {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    tool = name;
    document.querySelectorAll("#tools button").forEach(x => x.classList.toggle("on", x === b));
    $("fmt").replaceChildren(...TOOLS[name].map(f => new Option(f.toUpperCase(), f)));
  };
  $("tools").append(b);
}
$("tools").firstChild.click();

function pick(list) {
  files = [...list];
  const mb = files.reduce((n, f) => n + f.size, 0) / 1048576;
  $("list").textContent = files.length ? `${files.length} file(s), ${mb.toFixed(1)} MB: ` +
    files.slice(0, 5).map(f => f.name).join(", ") + (files.length > 5 ? ` and ${files.length - 5} more` : "") : "";
  detect();
}
function kind(f) {
  const ext = f.name.split(".").pop().toLowerCase();
  if (ext === "pdf") return "pdf";
  if (/^(png|jpe?g|webp|bmp|gif|avif)$/.test(ext)) return "image";
  if (/^(mp4|webm|mov|mkv|avi|flv|wmv|m4v|3gp)$/.test(ext)) return "video";
  if (/^(mp3|wav|ogg|m4a|flac|aac|opus|wma)$/.test(ext)) return "audio";
  return "unknown";
}
const GROUPS = {
  image: ["Image convert","Image compress","Images to PDF"],
  video: ["Video convert","Video compress","Video to GIF","Audio convert / extract"],
  audio: ["Audio convert / extract"],
  pdf: ["PDF to images","Split PDF","Merge PDF"]
};
function detect() {
  const kinds = new Set(files.map(kind));
  const k = kinds.size === 1 ? [...kinds][0] : "mixed";
  let allowed = GROUPS[k] || [];
  if (k === "pdf" && files.length > 1) allowed = ["Merge PDF","PDF to images","Split PDF"];
  const buttons = [...document.querySelectorAll("#tools button")];
  buttons.forEach(b => b.hidden = files.length > 0 && !allowed.includes(b.textContent));
  $("go").disabled = files.length > 0 && !allowed.length;
  if (allowed.length) {
    buttons.find(b => b.textContent === allowed[0]).click();
    $("status").textContent = "Detected: " + k;
  } else if (files.length) {
    $("status").textContent = k === "mixed" ? "Choose files of one type at a time." : "This file type is not supported.";
  } else $("status").textContent = "";
}
$("file").onchange = e => pick(e.target.files);
$("drop").ondragover = e => e.preventDefault();
$("drop").ondrop = e => { e.preventDefault(); pick(e.dataTransfer.files); };

const base = f => f.name.replace(/\.[^.]+$/, "");
function save(data, name) {
  // Avoid two results with the same name overwriting each other.
  const dot = name.lastIndexOf(".");
  let unique = name;
  for (let n = 2; used.has(unique.toLowerCase()); n++) unique = `${name.slice(0, dot)} (${n})${name.slice(dot)}`;
  name = unique;
  used.add(name.toLowerCase());
  const ext = name.split(".").pop();
  const blob = data instanceof Blob ? data : new Blob([data], {type: MIME[ext] || "application/octet-stream"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  results.push({name, blob, url: a.href});
  a.download = name;
  a.textContent = `Download ${name} (${(blob.size/1048576).toFixed(2)} MB)`;
  $("out").append(a);
}
function canvasBlob(canvas, ext, quality) {
  return new Promise((ok, no) => canvas.toBlob(b => b ? ok(b) : no(new Error("Could not encode image")), MIME[ext], quality));
}
async function toCanvas(file, ext) {
  const img = await createImageBitmap(file);
  const c = document.createElement("canvas");
  c.width = img.width; c.height = img.height;
  const x = c.getContext("2d");
  if (ext === "jpg") { x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(img, 0, 0);
  return c;
}

async function media(file, ext, i) {
  if (!ff) {
    $("status").textContent = "Loading media engine (first time only)...";
    const f = FFmpeg.createFFmpeg({
      mainName: "main",
      corePath: "https://cdn.jsdelivr.net/npm/@ffmpeg/core-st@0.11.1/dist/ffmpeg-core.js",
      progress: p => { if (files.length === 1) $("bar").value = Math.min(1, Math.max(0, p.ratio)); }
    });
    await f.load();
    ff = f;
  }
    const input = "in" + i, output = "out" + i + "." + ext;
  ff.FS("writeFile", input, await FFmpeg.fetchFile(file));
  let args = [];
  if (tool === "Video compress") args = ["-c:v","libx264","-crf","30","-preset","veryfast","-c:a","aac","-b:a","96k"];
  else if (tool === "Video to GIF") args = ["-vf","fps=10,scale=480:-1"];
  else if (tool.startsWith("Audio")) args = ["-vn"];
  else if (ext === "webm") args = ["-c:v","libvpx","-b:v","1M","-c:a","libvorbis"];
  try {
    await ff.run("-i", input, ...args, output);
    const data = ff.FS("readFile", output);
    if (!data.length) throw new Error("empty output");
    save(data, base(file) + "." + ext);
  } finally {
    for (const n of [input, output]) { try { ff.FS("unlink", n); } catch {} }
  }
}

async function pdfImages(file, ext) {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  const doc = await pdfjsLib.getDocument({data: await file.arrayBuffer()}).promise;
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const viewport = page.getViewport({scale: 2});
    const c = document.createElement("canvas");
    c.width = viewport.width; c.height = viewport.height;
    await page.render({canvasContext: c.getContext("2d"), viewport}).promise;
    save(await canvasBlob(c, ext, 0.92), `${base(file)}-page${n}.${ext}`);
  }
}

async function run() {
  const ext = $("fmt").value;
  const {PDFDocument} = PDFLib;
  if (tool === "Images to PDF" || tool === "Merge PDF") {
    const doc = await PDFDocument.create();
    for (const f of files) {
      if (tool === "Merge PDF") {
        const src = await PDFDocument.load(await f.arrayBuffer());
        (await doc.copyPages(src, src.getPageIndices())).forEach(p => doc.addPage(p));
      } else {
        const png = await canvasBlob(await toCanvas(f, "png"), "png");
        const img = await doc.embedPng(await png.arrayBuffer());
        doc.addPage([img.width, img.height]).drawImage(img, {x:0, y:0, width:img.width, height:img.height});
      }
    }
    save(await doc.save(), tool === "Merge PDF" ? "merged.pdf" : "images.pdf");
    return;
  }
  for (const [i, f] of files.entries()) {
    $("status").textContent = `File ${i + 1} of ${files.length}: ${f.name}`;
    $("bar").value = i / files.length;
    try {
    if (tool.startsWith("Image ")) {
      const q = tool === "Image compress" ? 0.65 : 0.92;
      save(await canvasBlob(await toCanvas(f, ext), ext, q), base(f) + "." + ext);
    } else if (tool === "Split PDF") {
      const src = await PDFDocument.load(await f.arrayBuffer());
      for (const p of src.getPageIndices()) {
        const doc = await PDFDocument.create();
        doc.addPage((await doc.copyPages(src, [p]))[0]);
        save(await doc.save(), `${base(f)}-page${p+1}.pdf`);
      }
    } else if (tool === "PDF to images") await pdfImages(f, ext);
    else await media(f, ext, i);
    } catch (e) {
      failed.push(f.name);
      // Restart the media engine in case this file crashed it.
      if (ff) { try { ff.exit(); } catch {} ff = null; }
    }
    await new Promise(r => setTimeout(r)); // let the page redraw
  }
}

async function addZip() {
  $("status").textContent = "Creating ZIP...";
  const zip = new JSZip();
  results.forEach(r => zip.file(r.name, r.blob));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(await zip.generateAsync({type: "blob"}));
  a.download = "openconvert.zip";
  a.textContent = `Download all ${results.length} files (ZIP)`;
  results.push({url: a.href});
  $("out").prepend(a);
}
$("go").onclick = async () => {
  if (!files.length) return $("status").textContent = "Choose a file first.";
  const buttons = document.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
  results.forEach(r => URL.revokeObjectURL(r.url));
  results = []; failed = []; used = new Set();
  $("out").replaceChildren(); $("bar").value = 0; $("status").textContent = "Working...";
  try {
    await run();
    if (results.length > 1) await addZip();
    $("status").textContent = failed.length
      ? `Finished. ${failed.length} file(s) failed: ${failed.join(", ")}`
      : "Done.";
    $("bar").value = 1;
  }
  catch (e) { $("status").textContent = "Failed: " + (e.message || e); }
  buttons.forEach(b => b.disabled = false);
};
</script>
</body>
</html>
