import path from "node:path";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderMedia } from "@remotion/renderer";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const root = process.cwd();
const outDir = path.resolve(root, "out");
fs.mkdirSync(outDir, { recursive: true });
const silent = path.resolve(outDir, "silent.mp4");

const t0 = Date.now();
const bundled = await bundle({
  entryPoint: path.resolve(root, "src/index.ts"),
  publicDir: path.resolve(root, "public"),
});
const comp = await selectComposition({
  serveUrl: bundled,
  id: "DemoVideo",
  browserExecutable: EDGE,
});
console.log("composition", comp.durationInFrames, comp.width, comp.height, comp.fps);

let last = -1;
await renderMedia({
  composition: comp,
  serveUrl: bundled,
  codec: "h264",
  outputLocation: silent,
  browserExecutable: EDGE,
  crf: 18,
  pixelFormat: "yuv420p",
  imageFormat: "jpeg",
  jpegQuality: 92,
  concurrency: 4,
  timeoutInMilliseconds: 120000,
  onProgress: ({ renderedFrames, encodedFrames }) => {
    const pct = Math.floor((renderedFrames / comp.durationInFrames) * 10) * 10;
    if (pct > last) {
      last = pct;
      console.log(`progress ${pct}% frames=${renderedFrames} encoded=${encodedFrames} t=${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  },
});
console.log("SILENT DONE", silent, ((Date.now() - t0) / 1000).toFixed(0) + "s");
