export const MAX_PHOTO_BYTES = 15 * 1024 * 1024;

export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif", "image/webp"];

const EXTENSIONS = /\.(jpe?g|png|heic|heif|webp)$/i;

/** Some phones report HEIC files with an empty MIME type, so the extension is checked too. */
export function isAcceptedPhoto(type: string, name: string) {
  return ACCEPTED_TYPES.includes(type) || (!type && EXTENSIONS.test(name));
}
