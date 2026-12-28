"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Project } from "@/content";
import { SpatialStage } from "./spatial-stage";

export type ExhibitProject = Pick<Project, "slug" | "name" | "category" | "summary" | "role" | "stack" | "links" | "cover" | "color">;

export function ProjectExhibit({ entries }: { entries: ExhibitProject[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const project = entries[active];
  const destination = project.links?.find((link) => link.kind === "live");
  const number = (n: number) => String(n).padStart(2, "0");

  function show(index: number, focus = false) {
    const next = (index + entries.length) % entries.length;
    setActive(next);
    if (focus) buttons.current[next]?.focus();
    const button = buttons.current[next];
    const track = button?.parentElement;
    if (button && track && track.scrollWidth > track.clientWidth) {
      track.scrollLeft += button.getBoundingClientRect().left - track.getBoundingClientRect().left - 8;
    }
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
    <div className="project-exhibit" style={{ "--exhibit-color": project.color || "#80dbfb" } as CSSProperties}>
      <div className="exhibit-nav">
        <p className="exhibit-nav-label micro">Explore projects</p>
        <div className="exhibit-index" role="tablist" aria-label="Featured projects">
          {entries.map((item, index) => <button key={item.slug} ref={(element) => { buttons.current[index] = element; }}
            type="button" role="tab" id={"tab-" + item.slug} aria-controls="selected-project" aria-selected={active === index}
            tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={(event) => choose(event, index)}>
            <span className="micro" aria-hidden="true">{number(index + 1)}</span><span>{item.name}</span><ArrowUpRight size={14} aria-hidden="true" />
          </button>)}
        </div>
      </div>
      <div className="exhibit-content" id="selected-project" role="tabpanel" aria-labelledby={"tab-" + project.slug}>
        <div className="exhibit-stage">
          <SpatialStage slug={project.slug} visual={project.cover} color={project.color} />
          <div className="exhibit-stage-meta micro" aria-hidden="true"><span>{project.category}</span><span>{number(active + 1)} / {number(entries.length)}</span></div>
          {destination ? <a className="button button-accent live-action exhibit-live" href={destination.url} target="_blank" rel="noreferrer">Visit live website <ArrowUpRight size={17} /></a>
            : <span className="live-pending micro exhibit-live">Live URL pending</span>}
        </div>
        <div className="exhibit-details" key={project.slug}>
          <div>
            <h3>{project.name}</h3>
            <p className="exhibit-summary">{project.summary}</p>
            <p className="exhibit-role">{project.role}</p>
          </div>
          <div className="exhibit-action-group">
            {!!project.stack.length && <ul className="tech-chips" aria-label="Technology">{project.stack.slice(0, 4).map((tech) => <li key={tech}>{tech}</li>)}</ul>}
            <div className="project-actions">
              <Link href={"/work/" + project.slug} prefetch={false} className="button button-quiet">Case study <ArrowRight size={17} /></Link>
            </div>
          </div>
        </div>
        <div className="exhibit-bottom">
          <p className="micro">{number(active + 1)} of {number(entries.length)}</p>
          <div className="exhibit-pagination">
            <button type="button" onClick={() => show(active - 1)} aria-label="Previous featured project"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => show(active + 1)} aria-label="Next featured project"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <noscript><ul className="exhibit-noscript">{entries.map((item) => <li key={item.slug}><a href={"/work/" + item.slug}>{item.name}</a></li>)}</ul></noscript>
    </div>
  );
}
