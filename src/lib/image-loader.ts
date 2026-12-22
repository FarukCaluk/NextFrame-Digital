// Points next/image at the copies made by scripts/images.mjs.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `/_img/${width}${src.replace(/^\/images/, "")}.webp`;
}
