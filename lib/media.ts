import files from "./media.json";

const cdn = "https://res.cloudinary.com/dpndj7zd1/image/upload/";
const images: Record<string, string> = files;

export function mediaUrl(path: string) {
  return images[path] ? cdn + images[path] : path;
}

export function fallbackImage(img: EventTarget | null) {
  if (!(img instanceof HTMLImageElement) || !img.currentSrc.startsWith(cdn)) return;
  const filename = img.currentSrc.slice(cdn.length);
  const local = Object.keys(images).find(path => images[path] === filename);
  if (!local) return;
  img.closest("picture")?.querySelectorAll("source").forEach(source => source.removeAttribute("srcset"));
  img.src = local;
}
