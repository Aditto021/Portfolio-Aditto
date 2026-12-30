"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Project } from "@/content";
import { SpatialStage } from "./spatial-stage";

export type ExhibitProject = Pick<Project, "slug" | "name" | "category" | "summary" | "detail" | "stack" | "links" | "cover" | "color">;
const defaultColor = "#80dbfb";

export function ProjectExhibit({ entries }: { entries: ExhibitProject[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const project = entries[active];
  const destination = project.links?.find((link) => link.kind === "live");

  function show(index: number, focus = false) {
    const next = (index + entries.length) % entries.length;
    setActive(next);
    const button = buttons.current[next];
    const track = button?.parentElement;
    if (!button || !track) return;
    if (focus) button.focus({ preventScroll: true });
    const bounds = button.getBoundingClientRect();
    const rail = track.getBoundingClientRect();
    if (bounds.left < rail.left + 4) track.scrollLeft += bounds.left - rail.left - 4;
    else if (bounds.right > rail.right - 4) track.scrollLeft += bounds.right - rail.right + 4;
  }

  function choose(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown": next = index + 1; break;
      case "ArrowLeft":
      case "ArrowUp": next = index - 1; break;
      case "Home": next = 0; break;
      case "End": next = entries.length - 1; break;
      default: return;
    }
    event.preventDefault();
    show(next, true);
  }

  return (
    <div className="project-exhibit" style={{ "--exhibit-color": project.color || defaultColor } as CSSProperties}>
      <div className="exhibit-nav">
        <div className="exhibit-nav-bar">
          <p className="exhibit-nav-label micro">Featured projects</p>
          <div className="exhibit-pagination">
            <p className="micro" aria-live="polite" aria-atomic="true">{active + 1} / {entries.length}</p>
            <button type="button" onClick={() => show(active - 1)} aria-label="Previous featured project"><ArrowLeft size={17} /></button>
            <button type="button" onClick={() => show(active + 1)} aria-label="Next featured project"><ArrowRight size={17} /></button>
          </div>
        </div>
        <div className="exhibit-index" role="tablist" aria-label="Featured projects">
          {entries.map((item, index) => <button key={item.slug} ref={(element) => { buttons.current[index] = element; }}
            type="button" role="tab" id={"tab-" + item.slug} aria-controls="selected-project" aria-selected={active === index}
            tabIndex={active === index ? 0 : -1} onClick={() => show(index)} onKeyDown={(event) => choose(event, index)}
            style={{ "--tab-color": item.color || defaultColor } as CSSProperties}>
            <span className="exhibit-thumbnail" aria-hidden="true">
              {item.cover && <img src={item.cover.src.replace(/\.webp$/, "-small.webp")} alt="" loading="lazy" decoding="async" width={640} height={400} />}
            </span>
            <span className="exhibit-tab-name">{item.name}</span>
          </button>)}
        </div>
      </div>
      <div className="exhibit-content" id="selected-project" role="tabpanel" aria-labelledby={"tab-" + project.slug}>
        <div className="exhibit-stage">
          <SpatialStage slug={project.slug} visual={project.cover} title={project.name} category={project.category} color={project.color} dockControls />
        </div>
        <div className="exhibit-details">
          <div className="exhibit-story" key={project.slug}>
            <p className="exhibit-category micro">{project.category}</p>
            <h3>{project.name}</h3>
            <p className="exhibit-summary">{project.summary}</p>
            {project.detail && <p className="exhibit-detail">{project.detail}</p>}
            {!!project.stack.length && <ul className="tech-chips" aria-label="Technology">{project.stack.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>}
          </div>
          <div className="exhibit-action-group">
            {destination ? <a className="button button-accent live-action exhibit-live" href={destination.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={17} /></a>
              : <span className="live-pending micro">Live URL pending</span>}
            <Link href={"/work/" + project.slug} prefetch={false} className="button button-quiet">Case study <ArrowRight size={17} /></Link>
          </div>
        </div>
      </div>
      <noscript><ul className="exhibit-noscript">{entries.map((item) => <li key={item.slug}><a href={"/work/" + item.slug}>{item.name}</a></li>)}</ul></noscript>
    </div>
  );
}
