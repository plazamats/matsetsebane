import { devProcess, processMetrics } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

export function DevProcess() {
  return <Section id="process"><SectionHeading eyebrow="How I Build" title="A process that keeps momentum without sacrificing quality." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{devProcess.map(({ title, metric, icon: Icon }, i) => <div key={title} className="glass rounded-lg p-5"><div className="flex items-center justify-between text-cyan-300"><Icon size={22} /><span className="font-mono text-xs">0{i + 1}</span></div><h3 className="mt-6 font-semibold text-white">{title}</h3><p className="mt-2 text-sm text-slate-400">{metric}</p></div>)}</div><div className="mt-8 space-y-4">{processMetrics.map((metric) => <div key={metric.label}><div className="mb-2 flex justify-between text-sm text-slate-300"><span>{metric.label}</span><span>{metric.value}</span></div><div className="h-2 rounded-full bg-white/10"><div className={`h-full rounded-full bg-cyan-300 ${metric.width}`} /></div></div>)}</div></Section>;
}
