"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Wordmark } from "./brand";

const sections = [
  { id: "work", name: "Work" },
  { id: "about", name: "About" },
  { id: "services", name: "Services" },
  { id: "skills", name: "Skills" },
];

export function SiteHeader() {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const home = path === "/";

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 26);
      if (!home) return;
      const ids = [...sections.map(({ id }) => id), "contact"];
      const current = ids
        .map((id) => document.getElementById(id))
        .filter((section) => section && section.getBoundingClientRect().top <= 155)
        .at(-1);
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menu]);

  return (
    <header className={"site-header" + (scrolled || !home || menu ? " solid" : "")}>
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Aditto, home" onClick={() => setMenu(false)}>
          <Wordmark />
        </Link>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-controls="primary-navigation" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="primary-navigation" className={"site-nav" + (menu ? " open" : "")} aria-label="Main navigation">
          <Link className="nav-home" href="/" onClick={() => setMenu(false)}>Home</Link>
          {sections.map((section) => (
            <Link key={section.id} href={(home ? "" : "/") + "#" + section.id} aria-current={(home ? active === section.id : section.id === "work" && path.startsWith("/work")) ? "location" : undefined} onClick={() => setMenu(false)}>{section.name}</Link>
          ))}
          <Link className="mobile-contact" href="/#contact" onClick={() => setMenu(false)}>Contact <ArrowUpRight size={16} /></Link>
        </nav>
        <Link className="button button-quiet header-cta" href="/#contact">Let’s talk <ArrowUpRight size={16} /></Link>
      </div>
    </header>
  );
}
