import { BookOpen, Cpu, MapPin, School } from "lucide-react";
import { focusAreas } from "@/constants/site";
import { Section, SectionHeading, Cards } from "./_shared";

const profile = [
  { label: "Study", value: "ICT: Applications Development", icon: BookOpen },
  { label: "Institution", value: "Cape Peninsula University of Technology", icon: School },
  { label: "Based in", value: "Cape Town, South Africa", icon: MapPin },
  { label: "Current focus", value: "Mobile, Java & backend systems", icon: Cpu },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="A little about me" title="I learn by building useful software." text="I’ve completed my second year of ICT: Applications Development at CPUT and start my third year next month. I enjoy taking a problem from an early idea to a working app, and learning the product and technical details along the way." />
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{profile.map(({ label, value, icon: Icon }) => <article key={label} className="glass rounded-xl border border-white/[.08] p-4 transition hover:-translate-y-0.5 hover:border-cyan-200/30"><div className="flex items-center justify-between"><span className="font-mono text-[9px] uppercase tracking-[.16em] text-slate-400">{label}</span><Icon size={15} className="text-cyan-200" /></div><p className="mt-4 text-sm font-medium leading-5 text-white">{value}</p></article>)}</div>
      <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.18em] text-slate-500"><span className="h-px w-6 bg-cyan-300/50" />Engineering focus</div>
      <Cards items={focusAreas} />
    </Section>
  );
}
