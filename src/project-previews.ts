export type ProjectPreview = {
  scroll: string;
  video?: string;
  storefront?: { header: string; intro: string };
};

export function monitorSize(compact: boolean) {
  return compact ? { width: 480, height: 300 } : { width: 960, height: 600 };
}

const captured = new Set([
  "tta-shop", "feriwala", "resqbot", "jump-and-play", "myokotha", "ajker-patshala",
  "jele-barta", "eldercam", "aeroguard", "wedding-reception", "eldercam-motion",
]);

export function projectPreview(slug: string, compact: boolean): ProjectPreview | undefined {
  if (!captured.has(slug)) return;
  const variant = compact ? "-small" : "";
  if (slug === "tta-shop") {
    return {
      scroll: "/previews/tta-walkthrough" + variant + ".webp",
      video: "/previews/tta-shop" + variant + ".webm",
      storefront: {
        header: "/previews/tta-walkthrough-header" + variant + ".webp",
        intro: "/previews/tta-walkthrough-slide" + variant + ".webp",
      },
    };
  }
  return {
    scroll: "/previews/" + slug + variant + ".webp",
  };
}
