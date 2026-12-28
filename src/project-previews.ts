export type ProjectPreview = { scroll: string; video?: string };

export function monitorSize(compact: boolean) {
  return compact ? { width: 480, height: 300 } : { width: 960, height: 600 };
}

const captured = new Set([
  "tta-shop", "feriwala", "resqbot", "jump-and-play", "myokotha", "ajker-patshala",
  "jele-barta", "eldercam", "aeroguard", "wedding-reception", "eldercam-motion",
]);

export function projectPreview(slug: string, compact: boolean): ProjectPreview | undefined {
  if (!captured.has(slug)) return;
  const asset = "/previews/" + slug + (compact ? "-small" : "");
  return {
    scroll: asset + ".webp",
    video: slug === "tta-shop" ? asset + ".webm" : undefined,
  };
}
