import { ArrowUpRight, ClipboardList, MapPinned, ShieldCheck, Truck } from "lucide-react";
import { projectExtras, projects } from "@/constants/site";
import { Section } from "./_shared";

const workAreas = [
  { label: "Fleet & drivers", icon: Truck, detail: "Vehicles, people, maintenance" },
  { label: "Dispatch", icon: ClipboardList, detail: "Shipments and delivery status" },
  { label: "Route planning", icon: MapPinned, detail: "Routes and live tracking" },
];

export function FeaturedProject() {
  const project = projects[0];
  const detail = projectExtras[project.title];
  return (
    <Section id="theguild" className="pb-24 pt-20">
      <div className="mb-7 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.22em] text-cyan-200"><span className="h-px w-8 bg-cyan-300" />Featured project</div>
      <div className="overflow-hidden rounded-2xl border border-cyan-200/15 bg-[#0b1423] shadow-[0_30px_100px_-60px_rgba(34,211,238,.3)]">
        <div className="grid lg:grid-cols-[.88fr_1.12fr]">
          <div className="flex flex-col p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[.12em] text-slate-400"><span className="rounded border border-cyan-200/20 bg-cyan-300/[.06] px-2.5 py-1 text-cyan-100">Logistics platform</span><span className="rounded border border-white/10 px-2.5 py-1">Java 21</span><span className="rounded border border-white/10 px-2.5 py-1">Spring Boot</span></div>
            <h2 className="mt-8 text-5xl font-semibold tracking-[-.065em] text-white sm:text-6xl">LOGISTIQ<span className="text-cyan-300">_</span></h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">{project.description}</p>
            <div className="mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-5">{detail.metrics.map((metric) => <div key={metric.label}><p className="text-sm font-semibold tracking-tight text-cyan-200 sm:text-base">{metric.value}</p><p className="mt-1 text-[10px] uppercase tracking-[.12em] text-slate-500">{metric.label}</p></div>)}</div>
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit items-center gap-3 rounded-md border border-cyan-200/25 px-5 py-3 text-sm font-medium text-cyan-100 transition hover:border-cyan-100/60 hover:bg-cyan-300/[.08]">View source repository <ArrowUpRight size={16} /></a>
          </div>

          <div className="relative flex min-h-[430px] flex-col justify-center overflow-hidden border-t border-white/[.08] bg-[#08111f] p-5 sm:p-9 lg:border-l lg:border-t-0">
            <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.12]" style={{ backgroundImage: "linear-gradient(rgba(103,232,249,.25) 1px,transparent 1px),linear-gradient(90deg,rgba(103,232,249,.25) 1px,transparent 1px)", backgroundSize: "32px 32px" }} />
            <div className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#0d1828] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[.08] px-4 py-3 font-mono text-[9px] uppercase tracking-[.15em] text-slate-500"><span>Operations overview</span><span className="flex items-center gap-1.5 text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />LOGISTIQ</span></div>
              <div className="p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-sm font-semibold text-white">One view of the operation</p><p className="mt-1 text-[11px] text-slate-500">Fleet, dispatch, and delivery workflows</p></div><span className="rounded-md border border-cyan-200/15 bg-cyan-300/[.06] px-2.5 py-1 font-mono text-[9px] text-cyan-100">SPRING BACKEND</span></div>
                <div className="grid gap-3 sm:grid-cols-3">{workAreas.map(({ label, icon: Icon, detail: description }, index) => <div key={label} className={`rounded-lg border p-4 ${index === 1 ? "border-cyan-200/25 bg-cyan-300/[.055]" : "border-white/[.08] bg-white/[.025]"}`}><div className="flex items-center gap-2 text-cyan-100"><Icon size={17} /><span className="text-xs font-semibold">{label}</span></div><p className="mt-3 min-h-10 text-[10px] leading-5 text-slate-400">{description}</p></div>)}</div>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[.08] pt-4"><span className="inline-flex items-center gap-1.5 rounded border border-white/[.08] px-2 py-1 font-mono text-[9px] text-slate-400"><ShieldCheck size={12} className="text-cyan-200" />Role-based access</span>{["REST API", "WebSockets", "PostgreSQL", "Redis"].map((item) => <span key={item} className="rounded border border-white/[.08] px-2 py-1 font-mono text-[9px] text-slate-400">{item}</span>)}</div>
              </div>
            </div>
            <p className="relative mt-3 text-center font-mono text-[9px] uppercase tracking-[.16em] text-slate-600">A connected workspace for fleet and delivery operations</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
