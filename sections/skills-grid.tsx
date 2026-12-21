import { ArrowUpRight, Code2 } from "lucide-react";
import { languages } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

const skillInfo: Record<string, { area: string; use: string; projects: string[] }> = {
  Flutter: { area: "Cross platform apps", use: "Mobile product development", projects: ["The Guild", "FNB Mzansi Matrix"] },
  Java: { area: "Application systems", use: "Client/server, Spring Boot & desktop development", projects: ["LOGISTIQ", "Enterprise IAM Platform", "ShopSphere", "Library Management System", "Student Records System"] },
  CSS: { area: "Web interfaces", use: "Layout, visual systems, responsive styling", projects: [] },
  HTML: { area: "Web foundations", use: "Semantic page structure", projects: [] },
  JavaScript: { area: "Web & backend", use: "Application logic, Node.js & React services", projects: ["LOGISTIQ", "Enterprise IAM Platform", "Mimi Video Call Backend"] },
  SQL: { area: "Data systems", use: "PostgreSQL & relational persistence", projects: ["LOGISTIQ", "Enterprise IAM Platform", "ShopSphere", "Library Management System", "Student Records System"] },
  Python: { area: "Programming", use: "Scripting and core programming", projects: [] },
};

export function SkillsGrid() {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="Toolkit / 02" title="Tools tied to real builds." text="A practical stack across mobile, web, server, and data work. Each technology is connected to the kind of problems it helps solve." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {languages.map((skill, i) => {
          const info = skillInfo[skill];
          return (
            <article
              key={skill}
              className="group relative overflow-hidden rounded-xl border border-white/[.09] bg-[#0b1423]/90 p-5 transition hover:-translate-y-1 hover:border-cyan-200/30 hover:shadow-[0_18px_50px_-28px_rgba(34,211,238,.22)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[.15em] text-cyan-200/75">{info.area}</span>
                <span className="font-mono text-[10px] tabular-nums text-slate-600">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-7 flex items-center gap-2 text-xl font-semibold text-white">
                <Code2 size={18} className="text-cyan-200" />
                {skill}
              </h3>
              <p className="mt-2 min-h-10 text-xs leading-5 text-slate-400">{info.use}</p>
              <div className="mt-5 border-t border-white/[.08] pt-3">
                {info.projects.length ? (
                  <>
                    <p className="mb-2 font-mono text-[8px] uppercase tracking-[.14em] text-slate-600">Used in</p>
                    <div className="flex flex-wrap gap-1.5">
                      {info.projects.slice(0, 2).map((project) => (
                        <a
                          key={project}
                          href="#projects"
                          className="inline-flex items-center gap-1 rounded border border-white/[.08] bg-white/[.025] px-2 py-1 text-[10px] text-slate-300 transition hover:border-cyan-200/40 hover:text-cyan-100"
                        >
                          {project}
                          <ArrowUpRight size={10} className="text-cyan-300" />
                        </a>
                      ))}
                      {info.projects.length > 2 ? (
                        <span className="px-1 py-1 font-mono text-[10px] text-slate-500">+{info.projects.length - 2}</span>
                      ) : null}
                    </div>
                  </>
                ) : (
                  <span className="font-mono text-[9px] uppercase tracking-[.1em] text-slate-600">Core toolkit</span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
