"use client";

import { technologies } from "@/constants/site";
import { Section } from "./_shared";

export function TechnologyMarquee() {
  const items = [...technologies, ...technologies];
  return (
    <Section id="technology" className="overflow-hidden py-8">
      <div className="flex min-w-max animate-marquee gap-3">
        {items.map((technology, index) => (
          <span key={`${technology}-${index}`} className="rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 font-mono text-xs text-cyan-100">
            {technology}
          </span>
        ))}
      </div>
    </Section>
  );
}
