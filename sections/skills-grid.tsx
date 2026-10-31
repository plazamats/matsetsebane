import { languages } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

export function SkillsGrid() {
  return <Section id="skills"><SectionHeading eyebrow="Toolkit" title="The stack behind the work." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{languages.map((skill, i) => <div key={skill} className="glass rounded-lg border border-white/10 p-5"><span className="font-mono text-xs text-cyan-300">0{i + 1}</span><h3 className="mt-8 text-lg font-semibold text-white">{skill}</h3><div className="mt-4 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400" /></div>)}</div></Section>;
}
