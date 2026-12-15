import path from "node:path";
import { bundle } from "@remotion/bundler";
import { selectComposition, renderStill } from "@remotion/renderer";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const frames = process.argv.slice(2).map(Number);
const root = process.cwd();
const bundled = await bundle({
  entryPoint: path.resolve(root, "src/index.ts"),
  publicDir: path.resolve(root, "public"),
});
const comp = await selectComposition({
  serveUrl: bundled,
  id: "DemoVideo",
  browserExecutable: EDGE,
});
console.log("composition", comp.durationInFrames, comp.width, comp.height);
for (const f of frames) {
  const out = path.resolve(root, "out/raw", `f${String(f).padStart(4, "0")}.png`);
  await renderStill({
    composition: comp,
    serveUrl: bundled,
    output: out,
    frame: f,
    browserExecutable: EDGE,
    imageFormat: "png",
    onBrowserLog: (log) => {
      if (log.type === "error") console.log("BROWSER ERROR", log.text);
    },
  });
  console.log("rendered", f, "->", out);
}
console.log("STILLS DONE");
