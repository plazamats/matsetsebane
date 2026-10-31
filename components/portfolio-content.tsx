"use client";

import { SiteHeader } from "./site-header";
import { CommandPaletteProvider } from "./command-palette";
import { ScrollProgress } from "./scroll-progress";
import { CinematicLoader } from "./cinematic-loader";
import { CursorGlow } from "./cursor-glow";
import { Starfield } from "./starfield";
import { AchievementProvider } from "./achievements";
import { MatrixRain } from "./matrix-rain";
import { RocketTop } from "./rocket-top";
import { About } from "@/sections/about";
import { Certifications } from "@/sections/certifications";
import { Contact } from "@/sections/contact";
import { DevProcess } from "@/sections/dev-process";
import { FeaturedProject } from "@/sections/featured-project";
import { Hero } from "@/sections/hero";
import { Projects } from "@/sections/projects";
import { ShipLog } from "@/sections/ship-log";
import { SkillsGrid } from "@/sections/skills-grid";
import { TechnologyMarquee } from "@/sections/technology-marquee";
import { Testimonials } from "@/sections/testimonials";
import { Timeline } from "@/sections/timeline";
import { DeveloperTerminal } from "@/components/developer-terminal";

export function PortfolioContent() {
  return (
    <CommandPaletteProvider>
      <AchievementProvider>
        <CinematicLoader />
        <Starfield />
        <MatrixRain />
        <CursorGlow />
        <ScrollProgress />
        <SiteHeader />
        <main>
          <Hero />
          <TechnologyMarquee />
          <About />
          <SkillsGrid />
          <FeaturedProject />
          <DevProcess />
          <Projects />
          <Timeline />
          <ShipLog />
          <Certifications />
          <DeveloperTerminal />
          <Testimonials />
          <Contact />
        </main>
        <RocketTop />
      </AchievementProvider>
    </CommandPaletteProvider>
  );
}
