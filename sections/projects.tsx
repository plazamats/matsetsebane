"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { projects, projectExtras } from "@/constants/site";
import { ProjectModal } from "@/components/project-modal";
import { Section, SectionHeading } from "./_shared";

const groups = ["All work", "Mobile", "Java", "Backend", "Other"] as const;
const pageSize = 3;
type Group = (typeof groups)[number];
type ProjectGroup = Exclude<Group, "All work">;
const categories = (technologies: string[]): ProjectGroup[] => {
  const stack = technologies.join(" ").toLowerCase();
  const result: ProjectGroup[] = [];
  const isJava = /java|jdbc|maven/.test(stack);
  if (/flutter|dart|react native|swift|kotlin/.test(stack)) result.push("Mobile");
  if (isJava) result.push("Java");
  if (isJava || /spring|node|socket|websocket|web rtc|express/.test(stack)) result.push("Backend");
  if (!result.length) result.push("Other");
  return result;
};
function ProjectPreview({ project, categories, index }: { project: (typeof projects)[number]; categories: ProjectGroup[]; index: number }) {
  return (
    <div className="relative h-36 overflow-hidden border-b border-white/[.08] bg-[#08111e] p-3">
      <div aria-hidden className="absolute inset-0 opacity-[.14]" style={{ backgroundImage: "linear-gradient(rgba(103,232,249,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(103,232,249,.2) 1px,transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="relative h-full overflow-hidden rounded-lg border border-white/[.1] bg-[#0b1423]/95 shadow-xl">
        <div className="flex h-6 items-center justify-between border-b border-white/[.08] px-2.5 font-mono text-[8px] uppercase tracking-[.12em] text-slate-500"><span className="flex items-center gap-1"><i className="h-1 w-1 rounded-full bg-rose-400/80" /><i className="h-1 w-1 rounded-full bg-amber-300/80" /><i className="h-1 w-1 rounded-full bg-emerald-300/80" /> <span className="ml-1">Project workspace</span></span><span className="text-cyan-200/70">{categories.join(" · ")} / {String(index + 1).padStart(2, "0")}</span></div>
        <div className="grid h-[calc(100%-1.5rem)] grid-cols-[72px_1fr]">
          <div className="border-r border-white/[.07] p-2"><div className="mb-2 h-2 w-10 rounded-sm bg-cyan-200/45" /><div className="space-y-1.5">{["Overview", "Services", "Data"].map((name, i) => <div key={name} className={`rounded px-1.5 py-1 font-mono text-[7px] ${i === 0 ? "bg-cyan-300/10 text-cyan-100" : "text-slate-600"}`}>{name}</div>)}</div></div>
          <div className="p-2.5"><div className="flex items-center justify-between"><div><p className="text-[9px] font-semibold text-slate-200">{project.title}</p><p className="mt-0.5 font-mono text-[7px] uppercase tracking-[.1em] text-slate-500">Technical overview</p></div><span className="rounded border border-emerald-300/20 bg-emerald-300/[.06] px-1.5 py-0.5 font-mono text-[7px] text-emerald-200">ACTIVE</span></div><div className="mt-2 grid grid-cols-2 gap-1.5">{project.technologies.slice(0, 4).map((tech, i) => <div key={tech} className="rounded border border-white/[.08] bg-white/[.025] px-1.5 py-1"><p className="font-mono text-[6px] uppercase text-slate-600">{i % 2 === 0 ? "Technology" : "Service"}</p><p className="mt-0.5 truncate text-[8px] font-medium text-slate-300">{tech}</p></div>)}</div></div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<(typeof projects)[number]>();
  const [active, setActive] = useState<Group>("All work");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => projects.filter((project) => {
    const matchesGroup = active === "All work" || categories(project.technologies).includes(active);
    const searchable = `${project.title} ${project.description} ${project.technologies.join(" ")}`.toLowerCase();
    return matchesGroup && searchable.includes(query.toLowerCase().trim());
  }), [active, query]);
  const pageCount = Math.ceil(filtered.length / pageSize);
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <Section id="projects" className="overflow-hidden">
      <div className="mb-9 flex flex-col gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div><SectionHeading eyebrow="Selected work · Product and systems" title="Software in the real world." text="Mobile products, connected platforms, and dependable systems. Search the stack or filter by the kind of engineering behind each build." /></div>
        <div className="shrink-0 rounded-xl border border-white/10 bg-white/[.035] px-5 py-3 sm:mb-1"><span className="font-mono text-2xl font-semibold text-white">{String(projects.length).padStart(2, "0")}</span><span className="ml-2 text-sm text-slate-400">projects</span></div>
      </div>

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {groups.map((group) => <button key={group} type="button" onClick={() => { setActive(group); setPage(1); }} className={`rounded-full border px-4 py-2 text-sm transition ${active === group ? "border-cyan-200/60 bg-cyan-300 text-slate-950" : "border-white/10 bg-white/[.03] text-slate-300 hover:border-white/25 hover:text-white"}`} aria-pressed={active === group}>{group}{group === "All work" ? <span className="ml-2 opacity-60">{projects.length}</span> : null}</button>)}
        </div>
        <label className="flex min-h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-4 text-slate-400 focus-within:border-cyan-200/50 lg:w-64">
          <Search size={15} /><span className="sr-only">Search projects</span><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Find a project or tool" className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />{query ? <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); setPage(1); }} className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"><X size={14} /></button> : null}
        </label>
      </div>

      {visible.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => {
          const index = projects.indexOf(project);
          const projectGroups = categories(project.technologies);
          return <article key={project.title} className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-xl border border-white/[.09] bg-[#0b1423]/90 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30 hover:shadow-[0_18px_60px_-28px_rgba(34,211,238,.24)]">
            <ProjectPreview project={project} categories={projectGroups} index={index} />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold tracking-tight text-white">{project.title}</h3>{project.repoUrl ? <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-200/40 hover:text-cyan-100"><ArrowUpRight size={15} /></a> : null}</div>
              <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">{project.technologies.slice(0, 4).map((tech) => <span key={tech} className="rounded-full border border-white/[.08] bg-white/[.025] px-2.5 py-1 text-[11px] text-slate-300">{tech}</span>)}{project.technologies.length > 4 ? <span className="px-1.5 py-1 text-[11px] text-slate-500">+{project.technologies.length - 4}</span> : null}</div>
              <button type="button" onClick={() => setSelected(project)} className="mt-5 flex min-h-10 items-center justify-between border-t border-white/[.08] pt-4 text-left text-sm font-medium text-slate-200 transition group-hover:text-cyan-100"><span>Explore case study</span><ArrowDownRight size={17} className="transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" /></button>
            </div>
          </article>;
        })}
      </div> : <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center text-sm text-slate-400">No projects match that search. Try another name or technology.</div>}

      {pageCount > 1 ? <nav className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[.08] pt-5 sm:flex-row" aria-label="Project pages">
        <p className="text-xs text-slate-500">Showing <span className="font-mono text-slate-300">{(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)}</span> of <span className="font-mono text-slate-300">{filtered.length}</span> projects</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} aria-label="Previous project page" className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/10 px-3 text-sm text-slate-300 transition hover:border-cyan-200/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"><ChevronLeft size={16} />Previous</button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => <button key={pageNumber} type="button" onClick={() => setPage(pageNumber)} aria-label={`Project page ${pageNumber}`} aria-current={page === pageNumber ? "page" : undefined} className={`h-10 min-w-10 rounded-lg border px-3 font-mono text-sm transition ${page === pageNumber ? "border-cyan-200/50 bg-cyan-300/10 text-cyan-100" : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"}`}>{String(pageNumber).padStart(2, "0")}</button>)}
          <button type="button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount} aria-label="Next project page" className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/10 px-3 text-sm text-slate-300 transition hover:border-cyan-200/30 hover:text-white disabled:cursor-not-allowed disabled:opacity-35">Next<ChevronRight size={16} /></button>
        </div>
      </nav> : null}
      {selected ? <ProjectModal project={selected} extra={projectExtras[selected.title]} onClose={() => setSelected(undefined)} /> : null}
    </Section>
  );
}
