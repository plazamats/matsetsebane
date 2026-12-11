"use client";

import { ArrowDownRight, Download, Mail, MapPin, Play } from "lucide-react";
import { socialLinks } from "@/constants/site";
import { replayIntro } from "@/components/cinematic-loader";
import { HoloPortrait } from "@/components/holo-portrait";
import outdoorPortrait from "@/images/matsetsebane-portrait.jpg";
import { Section } from "./_shared";

export function Hero() {
  return (
    <Section id="home" className="min-h-[92svh] pb-14 pt-32 sm:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.22em] text-cyan-200"><span className="h-px w-8 bg-cyan-300" />Software developer · Cape Town</p>
          <h1 className="mt-7 max-w-[780px] text-[3.65rem] font-semibold leading-[.94] tracking-[-.075em] text-white sm:text-7xl xl:text-[6.35rem]">
            Building useful <span className="block aurora-text">software for people.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">I&apos;m Matsetsebane Mojapelo, a software developer and ICT Applications Development student at CPUT. I build mobile apps, web platforms, and backend systems, and I&apos;m open to software opportunities.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-cyan-300 px-5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(103,232,249,.2)] transition hover:-translate-y-0.5 hover:bg-cyan-200">View my projects <ArrowDownRight size={17} /></a>
            <a href="/Plaza_Mojapelo_CV.pdf" download="Plaza_Mojapelo_CV.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/15 px-5 text-sm font-medium text-white/85 transition hover:border-white/35 hover:bg-white/[.04]"><Download size={15} /> Download CV</a>
            <a href="mailto:matsetsebanep@gmail.com" className="inline-flex min-h-12 items-center gap-2 rounded-md px-3 text-sm font-medium text-cyan-100 transition hover:bg-cyan-300/[.07]"><Mail size={15} /> Contact me</a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-xs text-white/50">
            <span className="inline-flex items-center gap-2"><MapPin size={14} className="text-cyan-200" />Cape Town, South Africa</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
            <span>Open to software opportunities</span>
            <a href="mailto:matsetsebanep@gmail.com" className="hidden transition hover:text-cyan-100 sm:inline">matsetsebanep@gmail.com</a>
            <span className="ml-auto flex items-center gap-2">{socialLinks.slice(0, 2).map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-white/65 transition hover:border-cyan-200/40 hover:text-cyan-200"><Icon size={16} /></a>)}</span>
          </div>
        </div>
        <HoloPortrait image={outdoorPortrait} />
      </div>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[.2em] text-white/40">
        <span>Mobile · Full stack · Backend</span>
        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={replayIntro}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/10 bg-white/[.03] px-3 text-cyan-200 transition hover:border-cyan-200/40 hover:bg-white/[.08]"
          >
            <Play size={11} /> Watch intro
          </button>
          <a href="#about" className="inline-flex min-h-9 items-center gap-2 transition hover:text-cyan-200">Scroll to explore <ArrowDownRight size={13} /></a>
        </div>
      </div>
    </Section>
  );
}
