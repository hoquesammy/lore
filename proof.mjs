import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import fs from "node:fs";
let doc = await getDocument({
  data: new Uint8Array(fs.readFileSync("test.pdf")),
}).promise;
let p = await doc.getPage(1),
  viewport = p.getViewport({ scale: 0.72 }),
  canvas = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
await p.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
console.log(
  doc.numPages,
  (await p.getTextContent()).items
    .map((x) => x.str)
    .join("")
    .slice(-180),
);
fs.writeFileSync("proof.jpg", canvas.toBuffer("image/jpeg"));
