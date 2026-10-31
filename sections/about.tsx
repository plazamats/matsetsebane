import { focusAreas, stats } from "@/constants/site";
import { Section, SectionHeading, Cards } from "./_shared";

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="A developer in the making, driven by curiosity." text="I’m a second-year ICT: Applications Development student at CPUT, learning to turn ideas into useful, dependable software. I care about the whole product: clear requirements, resilient systems, and interfaces that feel effortless." />
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((stat) => <div key={stat.label} className="glass rounded-lg p-4 text-center"><p className="text-2xl font-semibold text-white">{stat.value}{stat.suffix}</p><p className="mt-1 text-xs text-slate-400">{stat.label}</p></div>)}
      </div>
      <Cards items={focusAreas} />
    </Section>
  );
}
