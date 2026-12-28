import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/content";
import { BrandIcon, Wordmark } from "./brand";

export function Footer() {
  return (
    <footer className="site-footer spatial-footer">
      <div className="container footer-main">
        <div>
          <Link className="wordmark" href="/" aria-label="Aditto, home"><Wordmark /></Link>
          <p>{profile.name}<br />{profile.title}</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/#work">Work</Link><Link href="/#about">About</Link><Link href="/#services">Services</Link><Link href="/#skills">Skills</Link>
        </nav>
        <div className="footer-links social-links">
          <a href={profile.github} target="_blank" rel="noreferrer"><BrandIcon name="github" size={16} /> GitHub <ArrowUpRight size={14} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" size={16} /> LinkedIn <ArrowUpRight size={14} /></a>
          <a href={profile.facebook} target="_blank" rel="noreferrer"><BrandIcon name="facebook" size={16} /> Facebook <ArrowUpRight size={14} /></a>
          <a href={"mailto:" + profile.email}><BrandIcon name="gmail" size={16} /> {profile.email} <ArrowUpRight size={14} /></a>
        </div>
        <a href="#top" className="top-link" aria-label="Back to top"><ArrowUp size={20} /></a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.location}</span></div>
    </footer>
  );
}
