"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/content";

export function Archive({ entries }: { entries: Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const categories = [...new Set(entries.map((entry) => entry.category))];
  const words = query.trim().toLowerCase();
  const results = entries.filter((entry) => {
    const bag = [entry.name, entry.summary, entry.detail, entry.category, ...entry.stack].join(" ").toLowerCase();
    return (!filter || entry.category === filter) && (!words || bag.includes(words));
  });

  return <div className="archive">
    <div className="archive-controls">
      <div className="archive-filters" role="group" aria-label="Filter by project category">
        {["", ...categories].map((category) => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category || "All"}</button>)}
      </div>
      <label className="archive-search"><span className="sr-only">Search projects</span><Search aria-hidden="true" size={17} /><input type="search" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
    </div>
    <p className="archive-count micro" aria-live="polite">{results.length} {results.length === 1 ? "project" : "projects"}</p>
    {results.length ? <ul className="archive-list">
      {results.map((entry) => {
        const live = entry.links?.find((link) => link.kind === "live");
        return <li className="archive-row" key={entry.slug}><Link className="archive-entry" href={"/work/" + entry.slug} prefetch={false}>
        <span className="archive-category micro">{entry.category}</span>
        <span><strong>{entry.name}</strong><span className="archive-summary">{entry.summary}</span></span>
        <span className="archive-status">{entry.status ?? entry.stack.slice(0, 2).join(" · ")}</span>
        <ArrowUpRight size={19} aria-hidden="true" />
      </Link>{live && <a className="text-link archive-live" href={live.url} target="_blank" rel="noreferrer" aria-label={"Live site for " + entry.name}>Live site <ArrowUpRight size={15} /></a>}</li>;
      })}
    </ul> : <p className="archive-empty">No results. Try a different project name or category.</p>}
  </div>;
}
