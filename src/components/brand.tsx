type BrandName = "github" | "linkedin" | "facebook" | "gmail";

export function BrandIcon({ name, size = 18 }: { name: BrandName; size?: number }) {
  const ext = name === "github" ? "svg" : "png";
  return <img className={"brand-icon brand-icon-" + name} src={"/brand/" + name + "." + ext} width={size} height={size} alt="" aria-hidden="true" />;
}
