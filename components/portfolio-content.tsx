"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { CinematicLoader } from "./cinematic-loader";
import { NoiseTexture } from "./noise-texture";
import { RocketTop } from "./rocket-top";
import { Starfield } from "./starfield";
import { SiteHeader } from "./site-header";
import { CommandPaletteProvider } from "./command-palette";
import { ScrollProgress } from "./scroll-progress";
import { About } from "@/sections/about";
import { Contact } from "@/sections/contact";
import { FeaturedProject } from "@/sections/featured-project";
import { Footer } from "@/sections/footer";
import { Hero } from "@/sections/hero";
import { Projects } from "@/sections/projects";
import { SkillsGrid } from "@/sections/skills-grid";
import { AiDevelopment } from "@/sections/ai-development";

export function PortfolioContent() {
  const [introActive, setIntroActive] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <CinematicLoader onVisibilityChange={setIntroActive} />
      <div inert={introActive || undefined}>
        <Starfield />
        <NoiseTexture />
        <CommandPaletteProvider>
          <ScrollProgress />
          <SiteHeader />
          <main>
            <Hero />
            <About />
            <Projects />
            <FeaturedProject />
            <SkillsGrid />
            <AiDevelopment />
            <Contact />
          </main>
          <Footer />
          <RocketTop />
        </CommandPaletteProvider>
      </div>
    </MotionConfig>
  );
}
