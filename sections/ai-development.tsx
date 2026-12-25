"use client";

import { motion } from "framer-motion";
import { BookOpen, Bug, Code2, Layers3, ListChecks, UserRoundCheck } from "lucide-react";
import { Section, SectionHeading } from "./_shared";

const areas = [
  { title: "AI-Assisted Coding", icon: Code2, points: ["Exploring implementation approaches", "Generating code suggestions", "Improving existing code", "Understanding unfamiliar codebases"] },
  { title: "Problem Solving & Debugging", icon: Bug, points: ["Investigating complex programming errors", "Exploring possible solutions", "Debugging application issues", "Improving development efficiency"] },
  { title: "System Architecture", icon: Layers3, points: ["Exploring software architecture", "Planning application structures", "Evaluating technology choices", "Understanding scalable system designs"] },
  { title: "Research & Learning", icon: BookOpen, points: ["Learning unfamiliar technologies", "Understanding technical documentation", "Exploring development best practices", "Strengthening programming knowledge"] },
  { title: "Testing & Code Quality", icon: ListChecks, points: ["Exploring test cases", "Identifying potential bugs", "Reviewing implementation approaches", "Improving application reliability"] },
];

const tools = [
  { name: "ChatGPT", provider: "OpenAI", url: "https://chatgpt.com" },
  { name: "Claude", provider: "Anthropic", url: "https://claude.ai" },
  { name: "DeepSeek", provider: "DeepSeek", url: "https://chat.deepseek.com" },
];

export function AiDevelopment() {
  return (
    <Section id="ai-development">
      <SectionHeading eyebrow="Engineering workflow" title="AI-Assisted Development" text="Building smarter, solving problems faster, and exploring what's possible with AI." />
      <p className="mb-8 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">I leverage Artificial Intelligence throughout my software development journey to improve productivity, explore technical solutions, accelerate implementation and continuously improve the quality of my applications.</p>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {areas.map(({ title, icon: Icon, points }, index) => (
          <motion.article key={title} initial={false} whileHover={{ y: -3 }} transition={{ duration: 0.2 }} className="rounded-xl border border-white/[.09] bg-[#0b1423]/90 p-5 transition-colors hover:border-cyan-200/30 sm:p-6">
            <div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-200/15 bg-cyan-300/[.06] text-cyan-200"><Icon size={20} aria-hidden /></span><span className="font-mono text-[10px] text-slate-500">{String(index + 1).padStart(2, "0")}</span></div>
            <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{title}</h3>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">{points.map((point) => <li key={point} className="flex gap-2.5"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/70" />{point}</li>)}</ul>
          </motion.article>
        ))}
        <aside className="rounded-xl border border-white/[.09] bg-[#0b1423]/90 p-5 sm:p-6" aria-label="AI development tools">
          <p className="font-mono text-[10px] uppercase tracking-[.16em] text-cyan-200">Toolbox</p>
          <h3 className="mt-2 text-lg font-semibold text-white">AI development tools</h3>
          <div className="mt-4 space-y-2">{tools.map(({ name, provider, url }) => <a key={name} href={url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-3 rounded-lg border border-white/[.08] bg-white/[.025] px-3 py-2.5 transition-colors hover:border-cyan-200/30 focus-visible:outline focus-visible:outline-cyan-200"><span className="font-semibold text-white">{name}</span><span className="text-xs text-slate-400">{provider}</span></a>)}</div>
        </aside>
      </div>
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-200/15 bg-cyan-300/[.035] p-5 sm:p-6"><UserRoundCheck size={21} className="mt-1 shrink-0 text-cyan-200" aria-hidden /><p className="max-w-3xl text-sm leading-7 text-slate-300">AI is a tool in my development workflow, not a replacement for engineering knowledge. I use it to explore, learn, build and improve while maintaining responsibility for the code and solutions I deliver.</p></div>
    </Section>
  );
}
