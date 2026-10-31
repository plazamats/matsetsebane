import { Section, SectionHeading } from "./_shared";

export function ShipLog() {
  return <Section id="shiplog"><SectionHeading eyebrow="Ship Log" title="Small notes from the engineering deck." text="I believe shipping is a feedback loop: release thoughtfully, measure honestly, and keep improving." /><div className="glass rounded-lg p-6 font-mono text-sm leading-8 text-cyan-100/80">[online] systems are monitored<br />[ready] ideas are being turned into products<br />[next] collaborate on something useful</div></Section>;
}
