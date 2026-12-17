import files from "./media.json";

const cdn = "https://res.cloudinary.com/dpndj7zd1/image/upload/";
const images: Record<string, string> = files;

export function mediaUrl(path: string) {
  return images[path] ? cdn + images[path] : path;
}

export function sizedMediaUrl(url: string, width: number) {
  return url.startsWith(cdn)
    ? url.replace(cdn, `${cdn}f_auto,q_auto,w_${width}/`)
    : url;
}
