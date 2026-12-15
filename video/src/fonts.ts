import { staticFile } from "remotion";

let fontsPromise: Promise<void> | null = null;

export const loadFonts = (): Promise<void> => {
  if (fontsPromise) return fontsPromise;
  const defs: Array<[string, string, FontFaceDescriptors]> = [
    ["Wonky Chonk", staticFile("fonts/wonky-chonk.woff2"), { weight: "400", style: "normal" }],
    ["Rubik", staticFile("fonts/rubik-var.ttf"), { weight: "300 900", style: "normal" }],
    ["Roboto Mono", staticFile("fonts/roboto-mono-var.ttf"), { weight: "300 700", style: "normal" }],
  ];
  fontsPromise = Promise.all(
    defs.map(async ([family, url, desc]) => {
      const face = new FontFace(family, `url("${url}")`, desc);
      await face.load();
      document.fonts.add(face);
    })
  ).then(() => undefined);
  return fontsPromise;
};
