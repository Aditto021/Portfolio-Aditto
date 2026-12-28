import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Archive } from "@/components/archive";
import { projects } from "@/content";

export const metadata: Metadata = { title: "Project archive", description: "Browse Tanvir Ahmed Aditto’s web, mobile, AI, robotics and course projects.", alternates: { canonical: "/work" } };

export default function ProjectArchive() {
  return (
    <main id="main-content" className="inner-page" tabIndex={-1}>
      <section className="container">
        <Link href="/#work" className="text-link back-link"><ArrowLeft size={17} /> Selected work</Link>
        <div className="inner-intro">
          <p className="kicker"><span /> Work</p>
          <h1>Project archive<span className="accent">.</span></h1>
          <p>Browse deployed products, team collaborations, prototypes and coursework.</p>
        </div>
        <Archive entries={projects} />
      </section>
    </main>
  );
}
