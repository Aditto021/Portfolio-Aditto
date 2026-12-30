import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { archive, featured, type Project } from "@/content";
import { ProjectExhibit } from "./project-exhibit";

export function ProjectMedia({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.cover) return null;
  return <div className={"project-media media-" + project.slug}>
    <PortfolioImage src={project.cover.src} alt={project.cover.alt} sizes={sizes} />
  </div>;
}

export function PortfolioImage({ src, alt, sizes, width = 1240 }: { src: string; alt: string; sizes: string; width?: number }) {
  const small = src.replace(/\.webp$/, "-small.webp");
  return <img src={src} srcSet={small + " 640w, " + src + " " + width + "w"} sizes={sizes} alt={alt} loading="lazy" decoding="async" />;
}

export function Work() {
  const entries = featured.map(({ slug, name, category, summary, detail, stack, links, cover, color }) =>
    ({ slug, name, category, summary, detail, stack, links, cover, color }));
  return (
    <section className="section work-section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div><p className="kicker"><span /> Portfolio</p><h2 id="work-heading">Selected work<span className="accent">.</span></h2></div>
          <p>Products, interfaces and prototypes across web, mobile and physical systems.</p>
        </div>
        <ProjectExhibit entries={entries} />
        <div className="archive-invite" data-reveal><div><h3>Project archive</h3><p>{archive.length} additional builds, prototypes and coursework entries.</p></div><Link className="button button-quiet" href="/work">Browse the archive <ArrowRight size={18} /></Link></div>
      </div>
    </section>
  );
}
