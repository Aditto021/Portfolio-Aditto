type BrandName = "github" | "linkedin" | "facebook" | "gmail";

export function BrandIcon({ name, size = 18 }: { name: BrandName; size?: number }) {
  const ext = name === "github" ? "svg" : "png";
  return <img className={"brand-icon brand-icon-" + name} src={"/brand/" + name + "." + ext} width={size} height={size} alt="" aria-hidden="true" />;
}

export function Wordmark() {
  return <>
    <img className="brand-mark" src="/brand/aditto-mark.webp" width={42} height={27} alt="" />
    <img className="brand-word" src="/brand/aditto-word.webp" width={84} height={15} alt="" />
  </>;
}
