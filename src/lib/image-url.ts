/**
 * Image URLs from the same Supabase bucket as mauritius-explored.
 * Images are in bucket "images" at the project below.
 */
const SUPABASE_PROJECT_URL = "https://wpktirmzveoovxjqbqpq.supabase.co";
const SUPABASE_IMAGES_BASE = `${SUPABASE_PROJECT_URL}/storage/v1/object/public/images`;

function toFilename(path: string): string {
  const lastSlash = path.lastIndexOf("/");
  return lastSlash === -1 ? path : path.substring(lastSlash + 1);
}

export interface ImageTransformOptions {
  width?: number;
  height?: number;
  quality?: number;
}

export interface ResponsiveImageOptions {
  widths?: number[];
  quality?: number;
}

export function getImageUrl(path: string, transform?: ImageTransformOptions): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  /** Local images in /public (e.g. /fleet-island-hopper.png) are used as-is */
  if (path.startsWith("/")) return path;
  const filename = toFilename(path);
  return `${SUPABASE_IMAGES_BASE}/${filename}`;
}

export function getImageSrcSet(
  path: string,
  options?: ResponsiveImageOptions
): string {
  if (!path) return "";
  if (path.startsWith("/")) return "";
  const widths = options?.widths ?? [400, 800, 1200, 1600];
  const quality = options?.quality ?? 70;
  return widths
    .map((w) => `${getImageUrl(path, { width: w, quality })} ${w}w`)
    .join(", ");
}
