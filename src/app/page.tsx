import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { profile } from "@/content";
import { BrandIcon } from "@/components/brand";
import { HeroVisual } from "@/components/hero-visual";
import { PortfolioImage, Work } from "@/components/work";
import { Process, Services, Skills } from "@/components/capabilities";
import { ContactForm } from "@/components/contact";
import { siteUrl } from "@/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name, jobTitle: profile.title, url: siteUrl().href,
    sameAs: [profile.github, profile.linkedin, profile.facebook],
    worksFor: { "@type": "Organization", name: profile.employer },
    knowsAbout: ["Software development", "Creative development", "Flutter", "WebGL", "Robotics"],
  };
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <section className="hero" aria-labelledby="hero-heading">
        <HeroVisual />
        <div className="container hero-content">
          <div className="hero-copy">
            <p className="hero-role micro" data-intro><span className="signal" /> {profile.title}</p>
            <h1 id="hero-heading" data-intro>Ideas into<br /><em>real systems.</em></h1>
            <p className="hero-name" data-intro>{profile.name}</p>
            <p className="hero-description" data-intro>I build web products, mobile apps and interactive experiences that people can use.</p>
            <div className="hero-actions" data-intro>
              <Link className="button button-accent" href="#work">Explore my work <ArrowUpRight size={18} /></Link>
              <Link className="button button-quiet" href="#contact">Let’s work together <ArrowRight size={17} /></Link>
            </div>
          </div>
          <div className="hero-footer"><Link href="#work" className="scroll-link micro"><ArrowDown size={16} /> Scroll to explore</Link><span className="micro hero-location">{profile.location}</span></div>
        </div>
      </section>

      <Work />

      <section className="section about-section" id="about" aria-labelledby="about-heading">
        <div className="container about-grid">
          <figure className="portrait" data-reveal>
            <div className="portrait-image"><PortfolioImage src="/media/aditto.webp" alt="Portrait of Tanvir Ahmed Aditto" sizes="(max-width: 720px) 85vw, 42vw" width={920} /></div>
            <figcaption><span>{profile.name}</span><span className="micro">{profile.location}</span></figcaption>
          </figure>
          <div className="about-copy" data-reveal>
            <p className="kicker"><span /> About</p>
            <h2 id="about-heading">I’m Aditto<span className="accent">.</span></h2>
            <p className="about-lead">{profile.biography}</p>
            <p>{profile.approach}</p>
            <div className="experience-panel">
              <div><strong>{profile.experience}</strong><p>{profile.currentRole}</p></div>
              <span className="micro"><span className="signal" /> {profile.employer}</span>
            </div>
            <p className="about-education">{profile.education}</p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" /> Connect on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>

      <Services />
      <Skills />
      <Process />

      {profile.testimonials.length > 0 && <section className="section" aria-labelledby="testimonials-heading"><div className="container"><h2 id="testimonials-heading">Testimonials</h2>{profile.testimonials.map((item) => <figure key={item.name}><blockquote>{item.quote}</blockquote><figcaption>{item.name} · {item.context}</figcaption></figure>)}</div></section>}

      <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <div className="contact-copy" data-reveal>
            <p className="kicker"><span /> Contact</p>
            <h2 id="contact-heading">Have a project<br />in mind<span className="accent">?</span></h2>
            <p>Tell me what you’re building, where you are now, and what you’d like to make possible.</p>
            <a className="contact-email" href={"mailto:" + profile.email}><BrandIcon name="gmail" size={21} /> {profile.email} <ArrowUpRight size={17} /></a>
            <div className="contact-socials">
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer"><BrandIcon name="github" /> GitHub</a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><BrandIcon name="linkedin" /> LinkedIn</a>
              <a className="text-link" href={profile.facebook} target="_blank" rel="noreferrer"><BrandIcon name="facebook" /> Facebook</a>
            </div>
          </div>
          <ContactForm direct={Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)} />
        </div>
      </section>
    </main>
  );
}
