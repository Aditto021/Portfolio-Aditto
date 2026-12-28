import { ArrowUpRight } from "lucide-react";
import type { ProjectLink } from "@/content";
import { BrandIcon } from "./brand";

export function ProjectLinks({ links }: { links?: ProjectLink[] }) {
  if (!links?.length) return null;
  return (
    <div className="project-links">
      {links.map((link) => (
        <a className="text-link" href={link.url} key={link.url} target="_blank" rel="noreferrer">
          {link.kind === "code" && <BrandIcon name="github" size={15} />} {link.label} <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
