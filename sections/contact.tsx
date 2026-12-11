import { Mail, MessageCircle } from "lucide-react";
import { socialLinks } from "@/constants/site";
import { Section, SectionHeading } from "./_shared";

const primaryLinkClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_18px_60px_rgba(255,255,255,.18)] transition hover:-translate-y-0.5 hover:bg-cyan-100";

const ghostLinkClass =
  "neon-border inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/10 bg-transparent px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/40 hover:bg-cyan-300/10";

export function Contact() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let’s talk about what you’re building."
        text="Thanks for taking a look at my work. If you think I could contribute to your team or project, I’d be happy to hear from you."
      />
      <div className="flex flex-wrap gap-3">
        <a href="mailto:matsetsebanep@gmail.com" className={primaryLinkClass}>
          <Mail size={16} /> Email me
        </a>
        {socialLinks
          .filter(({ label }) => label !== "Email")
          .map(({ label, href, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" className={ghostLinkClass}>
              <Icon size={16} /> {label}
            </a>
          ))}
        <a href="https://wa.me/27677231506" target="_blank" rel="noreferrer" className={ghostLinkClass}>
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
      <a
        href="mailto:matsetsebanep@gmail.com"
        className="mt-4 inline-block text-sm text-slate-400 transition hover:text-cyan-100"
      >
        matsetsebanep@gmail.com
      </a>
    </Section>
  );
}
