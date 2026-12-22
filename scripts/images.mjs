// Makes the smaller WebP copies the site serves, so Vercel never has to (and never counts) a transformation.
// Runs before `npm run dev` and `npm run build`; copies that are up to date are skipped.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { widths } from "../src/lib/image-widths.mjs";

const jobs = [];
for (const file of await readdir("public/images", { recursive: true })) {
  if (!/\.(jpe?g|png|webp)$/i.test(file)) continue;
  const source = path.join("public/images", file);
  const changed = (await stat(source)).mtimeMs;
  for (const width of widths) {
    const target = path.join("public/_img", String(width), `${file}.webp`);
    const done = await stat(target).catch(() => null);
    if (!done || done.mtimeMs < changed) jobs.push({ source, target, width });
  }
}

let next = 0;
const work = async () => {
  while (next < jobs.length) {
    const { source, target, width } = jobs[next++];
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 90 }).toFile(target);
  }
};
await Promise.all(Array.from({ length: 4 }, work));
console.log(`images: ${jobs.length} copies made`);
