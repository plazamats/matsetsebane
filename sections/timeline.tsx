import { timeline } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

export function Timeline() {
  return <Section id="timeline"><SectionHeading eyebrow="Timeline" title="A steady evolution from fundamentals to product engineering." /><div className="space-y-4">{timeline.map((item) => <article key={item.date} className="glass rounded-lg border-l-2 border-cyan-300/50 p-5"><p className="font-mono text-xs uppercase tracking-widest text-cyan-300">{item.date}</p><h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3><p className="mt-2 leading-7 text-slate-300">{item.text}</p></article>)}</div></Section>;
}
