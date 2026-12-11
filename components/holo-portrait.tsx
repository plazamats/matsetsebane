"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, MapPin } from "lucide-react";

export function HoloPortrait({ image, label = "MATSETSEBANE MOJAPELO" }: { image: StaticImageData | string; label?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .12 }} className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute -inset-3 rounded-[1.5rem] border border-cyan-300/10" />
      <div className="relative overflow-hidden rounded-2xl border border-cyan-200/20 bg-[#0b1423] p-2 shadow-[0_0_80px_rgba(38,158,224,.12)]">
        <div className="flex items-center justify-between border-b border-white/[.08] px-3 py-2.5 font-mono text-[9px] uppercase tracking-[.15em] text-slate-500">
          <span className="flex items-center gap-2"><span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-rose-400/80" /><i className="h-1.5 w-1.5 rounded-full bg-amber-300/80" /><i className="h-1.5 w-1.5 rounded-full bg-emerald-300/80" /></span>profile://developer</span>
          <span className="text-cyan-200/70">MM · 001</span>
        </div>
        <div className="relative m-2 aspect-[.9] overflow-hidden rounded-lg border border-white/[.08] bg-slate-900">
          <Image src={image} alt={`${label}, portrait in Cape Town`} fill priority sizes="(max-width: 1024px) 90vw, 35vw" className="object-cover object-[center_38%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050b15]/90 via-transparent to-[#04101b]/10" />
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(103,232,249,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.22) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md border border-cyan-200/20 bg-[#06101c]/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[.12em] text-cyan-100 backdrop-blur"><Activity size={12} className="text-emerald-300" />Available for opportunities</div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4"><div><p className="font-mono text-[9px] uppercase tracking-[.2em] text-cyan-200">Cape Town · South Africa</p><p className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">{label}</p><p className="mt-1 text-xs text-white/60">Software developer · CPUT</p></div><a href="https://github.com/plazamats" target="_blank" rel="noreferrer" aria-label="Open GitHub profile" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-black/25 text-white transition hover:border-cyan-200/50 hover:text-cyan-100"><ArrowUpRight size={17} /></a></div>
        </div>
        <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-1 font-mono text-[9px] uppercase tracking-[.13em] text-slate-500"><span className="flex items-center gap-1.5"><MapPin size={11} className="text-cyan-300" />Western Cape</span><span>Apps · APIs · Product engineering</span></div>
      </div>
      <div aria-hidden className="absolute -right-2 top-[20%] h-px w-7 bg-gradient-to-r from-transparent to-cyan-200/70" />
      <div aria-hidden className="absolute -left-2 bottom-[21%] h-px w-7 bg-gradient-to-l from-transparent to-violet-300/70" />
    </motion.div>
  );
}
