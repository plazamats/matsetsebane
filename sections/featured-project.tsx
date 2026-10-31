import { theGuildFeatures } from "@/constants/site";
import { Section, SectionHeading, Cards } from "./_shared";

export function FeaturedProject() {
  return <Section id="theguild"><SectionHeading eyebrow="Featured Build" title="The Guild" text="A cross-platform community economy helping young people, entrepreneurs, and freelancers find work, trade, collaborate, and grow together." /><Cards items={theGuildFeatures.map(({ label, icon }) => ({ title: label, text: "A practical way to connect people with skills, work, customers, and community.", icon }))} /></Section>;
}
