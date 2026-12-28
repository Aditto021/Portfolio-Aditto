"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { process, projects, services, skills } from "@/content";

export function Services() {
  return <section className="section services" id="services" aria-labelledby="services-heading">
    <div className="container section-grid">
      <div data-reveal><p className="kicker"><span /> Services</p><h2 id="services-heading">What I build<span className="accent">.</span></h2><p className="section-description">From the first working prototype to a release people can use.</p><Link href="/#contact" className="text-link">Discuss a project <ArrowUpRight size={17} /></Link></div>
      <div className="service-rows" data-reveal>
        {services.map((service, index) => <details key={service.name} name="services" open={index === 0 ? true : undefined}>
          <summary><span className="micro">{String(index + 1).padStart(2, "0")}</span><strong>{service.name}</strong><Plus className="service-plus" size={21} /><Minus className="service-minus" size={21} /></summary>
          <div className="service-body"><p>{service.detail}</p><span className="micro">{service.tools}</span></div>
        </details>)}
      </div>
    </div>
  </section>;
}

export function Skills() {
  const [selected, setSelected] = useState(0);
  const current = skills[selected];
  const evidence = projects.filter((project) => current.evidence.includes(project.name));
  return <section className="section skills" id="skills" aria-labelledby="skills-heading">
    <div className="container">
      <div className="section-heading" data-reveal><div><p className="kicker"><span /> Skills</p><h2 id="skills-heading">Tools of the trade<span className="accent">.</span></h2></div><p>Technologies I’ve used in the projects shown here.</p></div>
      <div className="skills-panel" data-reveal>
        <div className="skill-options" role="group" aria-label="Skill category">
          {skills.map((skill, index) => <button key={skill.name} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{skill.name}<ArrowDownRight size={16} /></button>)}
        </div>
        <div className="skill-content" aria-live="polite" key={current.name}>
          <div className="skill-tags">{current.groups.map((tool) => <span key={tool}>{tool}</span>)}</div>
          <div className="skill-evidence"><span className="micro">Used in</span>{evidence.map((project) => <Link key={project.slug} href={"/work/" + project.slug} prefetch={false}>{project.name}</Link>)}</div>
        </div>
      </div>
    </div>
  </section>;
}

export function Process() {
  const [selected, setSelected] = useState(0);
  return <section className="section process-section" id="process" aria-labelledby="process-heading">
    <div className="container">
      <div className="section-heading" data-reveal><div><p className="kicker"><span /> Process</p><h2 id="process-heading">How I work<span className="accent">.</span></h2></div><p>Seven steps from understanding the problem to shipping a usable product.</p></div>
      <div className="process-flow" data-reveal>
        <div className="process-steps" role="group" aria-label="Project steps">
          {process.map(([name], index) => <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}><span className="micro">{String(index + 1).padStart(2, "0")}</span><span>{name}</span></button>)}
        </div>
        <div className="process-content" aria-live="polite" key={selected}><h3>{process[selected][0]}</h3><p>{process[selected][1]}</p></div>
      </div>
    </div>
  </section>;
}
