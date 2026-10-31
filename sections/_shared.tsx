"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section-shell ${className}`}>
      <div className="section-inner">{children}</div>
    </section>
  );
}

export function Cards({
  items,
}: {
  items: { title: string; text: string; icon?: React.ComponentType<{ size?: number }> }[];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map(({ title, text, icon: Icon }) => (
        <motion.article
          key={title}
          whileHover={{ y: -4 }}
          className="glass rounded-lg border border-white/10 p-5"
        >
          {Icon ? <Icon size={20} /> : null}
          <h3 className="mt-3 font-semibold text-white">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
        </motion.article>
      ))}
    </div>
  );
}

export { SectionHeading };
