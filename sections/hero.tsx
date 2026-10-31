"use client";

import { ArrowDown, Download } from "lucide-react";
import { role, socialLinks } from "@/constants/site";
import { HoloPortrait } from "@/components/holo-portrait";
import { Button } from "@/components/ui";
import outdoorPortrait from "@/images/matsetsebane-portrait.jpg";
import { Section } from "./_shared";

export function Hero() {
  return (
    <Section id="home" className="min-h-screen pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[.3em] text-cyan-300">Available for meaningful builds</p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            Building digital products that <span className="aurora-text">move forward.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            I&apos;m Matsetsebane Mojapelo, a software developer and second-year ICT: Applications Development student at Cape Peninsula University of Technology (CPUT). I&apos;m building my skills by creating thoughtful web platforms, robust APIs, and cloud-powered experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}>
              Explore my work <ArrowDown size={16} />
            </Button>
            <a
              href="/Matsetsebane-Mojapelo-CV.pdf"
              download="Matsetsebane-Mojapelo-CV.pdf"
              className="magnetic inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 px-5 py-2 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
            >
              Download CV <Download size={16} />
            </a>
            {socialLinks.slice(0, 2).map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/10 px-4 text-sm text-slate-200 hover:border-cyan-300/40">
                <Icon size={16} /> {label}
              </a>
            ))}
          </div>
        </div>
        <HoloPortrait image={outdoorPortrait} />
      </div>
    </Section>
  );
}
