import { STORY_H, STORY_W } from "./exportService.js";

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 25 * 1024 * 1024;

/** Decodes a photo in the browser and shrinks it to story size. Nothing is uploaded. */
export async function loadPhoto(file) {
  if (!PHOTO_TYPES.includes(file.type)) throw new Error("Use a JPG, PNG, WebP or AVIF photo.");
  if (file.size > MAX_BYTES) throw new Error("That photo is over 25 MB. Pick a smaller one.");
  let full;
  try {
    full = await createImageBitmap(file);
  } catch {
    throw new Error("That file couldn't be read as a photo. Try another one.");
  }
  const scale = Math.max(STORY_W / full.width, STORY_H / full.height);
  if (scale >= 1) return full;
  const small = await createImageBitmap(full, {
    resizeWidth: Math.round(full.width * scale),
    resizeHeight: Math.round(full.height * scale),
    resizeQuality: "high",
  });
  full.close();
  return small;
}
