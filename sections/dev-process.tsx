import { ArrowRight, Check } from "lucide-react";
import { devProcess } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

const outputs = ["Clear scope", "System model", "Working software", "Verified behavior", "Release", "Next iteration"];

export function DevProcess() {
  return (
    <Section id="process">
      <SectionHeading eyebrow="Workflow / 03" title="From the first question to a working release." text="A repeatable build loop: understand the problem, design the system, and improve it with feedback." />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{devProcess.map(({ title, metric, icon: Icon }, i) => <article key={title} className="group relative overflow-hidden rounded-xl border border-white/[.09] bg-[#0b1423]/90 p-5 transition hover:border-cyan-200/25">
        <div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-200/15 bg-cyan-300/[.06] text-cyan-200"><Icon size={18} /></span><span className="font-mono text-[10px] tracking-[.15em] text-slate-600">STEP / 0{i + 1}</span></div>
        <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">{metric}</p>
        <div className="mt-5 flex items-center gap-2 border-t border-white/[.08] pt-3 font-mono text-[9px] uppercase tracking-[.12em] text-slate-500"><Check size={12} className="text-cyan-300" />Output: {outputs[i]}</div>
      </article>)}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-cyan-200/10 bg-cyan-300/[.035] px-5 py-4 text-xs text-slate-400"><span className="font-mono uppercase tracking-[.14em] text-cyan-100">Build loop</span>{["Plan", "Implement", "Verify", "Learn"].map((step, i) => <span key={step} className="flex items-center gap-3"><span className="rounded border border-white/[.08] bg-[#0b1423] px-3 py-1.5 text-slate-300">{step}</span>{i < 3 ? <ArrowRight size={13} className="text-cyan-300/60" /> : null}</span>)}</div>
    </Section>
  );
}
