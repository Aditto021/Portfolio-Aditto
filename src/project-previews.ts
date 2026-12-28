export type ProjectPreview = { scroll: string; video?: string };

const captured = new Set([
  "tta-shop", "feriwala", "resqbot", "jump-and-play", "myokotha", "ajker-patshala",
  "jele-barta", "eldercam", "aeroguard", "wedding-reception", "eldercam-motion",
]);

export function projectPreview(slug: string): ProjectPreview | undefined {
  if (!captured.has(slug)) return;
  return {
    scroll: "/previews/" + slug + ".webp",
    video: slug === "tta-shop" ? "/previews/tta-shop.webm" : undefined,
  };
}
