import { Mail, MessageCircle } from "lucide-react";
import { socialLinks } from "@/constants/site";
import { Button } from "@/components/ui";
import { Section, SectionHeading } from "./_shared";

export function Contact() {
  return <Section id="contact"><SectionHeading eyebrow="Contact" title="Have a product idea? Let’s make it real." text="Tell me what you are building, where you are stuck, or what you want to explore next." /><div className="flex flex-wrap gap-3"><a href="mailto:matsetsebanep@gmail.com"><Button><Mail size={16} /> Send an email</Button></a>{socialLinks.filter(({ label }) => label !== "Email").map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer"><Button variant="ghost"><Icon size={16} /> {label}</Button></a>)}<a href="https://wa.me/27677231506" target="_blank" rel="noreferrer"><Button variant="ghost"><MessageCircle size={16} /> WhatsApp</Button></a></div></Section>;
}
