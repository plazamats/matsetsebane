"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, projectExtras } from "@/constants/site";
import { ProjectModal } from "@/components/project-modal";
import { Button } from "@/components/ui";
import closeUpPortrait from "@/images/image1.jpeg";
import { Section, SectionHeading } from "./_shared";

export function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[number]>();
  return <Section id="projects"><div className="mb-10 grid items-end gap-6 sm:grid-cols-[1fr_150px]"><div><SectionHeading eyebrow="Selected Work" title="Projects with a point of view." /></div><div className="relative mx-auto aspect-[4/5] w-32 overflow-hidden rounded-xl border border-white/15 shadow-glow sm:mx-0 sm:w-[150px]"><Image src={closeUpPortrait} alt="Matsetsebane Mojapelo smiling outdoors" fill sizes="150px" className="object-cover object-center" /></div></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <article key={project.title} className="glass flex flex-col rounded-lg border border-white/10 p-5"><p className="font-mono text-xs text-cyan-300">CASE STUDY</p><h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-6 text-slate-300">{project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded border border-white/10 px-2 py-1 text-xs text-slate-400">{tech}</span>)}</div><Button variant="ghost" className="mt-5" onClick={() => setSelected(project)}>View case study</Button></article>)}</div>{selected ? <ProjectModal project={selected} extra={projectExtras[selected.title]} onClose={() => setSelected(undefined)} /> : null}</Section>;
}
