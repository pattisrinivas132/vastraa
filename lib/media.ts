import files from "./media.json";

const cdn = "https://res.cloudinary.com/dpndj7zd1/image/upload/";
const images: Record<string, string> = files;

export function mediaUrl(path: string) {
  return images[path] ? cdn + images[path] : path;
}
