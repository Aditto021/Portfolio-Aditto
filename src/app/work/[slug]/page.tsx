import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { featured, projects } from "@/content";
import { ProjectLinks } from "@/components/project-links";
import { SpatialStage } from "@/components/spatial-stage";
import { CaseGallery } from "@/components/case-gallery";

type Route = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Route): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: "/work/" + project.slug },
    openGraph: { title: project.name, description: project.summary, ...(project.cover ? { images: [{ url: project.cover.src, alt: project.cover.alt }] } : {}) },
  };
}

export default async function CaseStudy({ params }: Route) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const sequence = project.featured ? featured : projects;
  const position = sequence.findIndex((item) => item.slug === project.slug);
  const next = sequence[(position + 1) % sequence.length];
  const chapters = project.story ? [
    ["challenge", "Challenge", project.story.challenge],
    ["research", "Research & evidence", project.story.evidence],
    ["design", "Design direction", project.story.direction],
    ["implementation", "Implementation", project.story.implementation],
    ["outcome", "Outcome", project.story.outcome],
  ] : [["overview", "Technical overview", project.detail ?? project.summary]];
  const images = [project.cover, ...project.gallery || []].filter((image) => image !== undefined);
  const live = project.links?.find((link) => link.kind === "live");

  return (
    <main id="main-content" className="inner-page case-page" tabIndex={-1} style={{ "--project-accent": project.color ?? "#70e2fc" } as React.CSSProperties}>
      <div className="container">
        <Link href={project.featured ? "/#work" : "/work"} className="text-link back-link"><ArrowLeft size={17} /> {project.featured ? "Selected work" : "Project archive"}</Link>
        <header className="inner-intro case-intro">
          <p className="kicker"><span /> {project.category}{project.status ? " · " + project.status : ""}</p>
          <h1>{project.name}<span className="accent">.</span></h1>
          <p>{project.summary}</p>
          <div className="case-actions">
            {live ? <a className="button button-accent live-action" href={live.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={18} /></a> : <span className="live-pending micro">Live URL pending</span>}
            <ProjectLinks links={project.links?.filter((link) => link !== live)} />
          </div>
        </header>
        <figure className="case-cover">
          <SpatialStage slug={project.slug} visual={project.cover} title={project.name} category={project.category} color={project.color} />
          {project.cover?.caption && <figcaption>{project.cover.caption}</figcaption>}
        </figure>
        <div className="case-columns" data-reveal>
          <aside className="case-facts" aria-label="Project facts">
            {project.role && <><h2>My contribution</h2><p>{project.role}</p></>}
            {project.stack.length > 0 && <><h2>Technology</h2><ul>{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul></>}
            {project.status && <><h2>Project status</h2><p>{project.status}</p></>}
            <nav className="case-index" aria-label="Case study sections">
              {chapters.map(([id, name]) => <a key={id} href={"#" + id}>{name}</a>)}
              {!!images.length && <a href="#gallery">Project gallery</a>}
            </nav>
          </aside>
          <div className="case-story">{chapters.map(([id, name, detail]) => <section key={id} id={id}><h2>{name}</h2><p>{detail}</p></section>)}</div>
        </div>
        {!!images.length && <CaseGallery images={images} />}
        <Link className="case-next" href={"/work/" + next.slug}><span><span className="micro">Next project</span><strong>{next.name}</strong></span><ArrowUpRight size={34} /></Link>
      </div>
    </main>
  );
}
