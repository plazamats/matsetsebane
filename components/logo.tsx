import { useId } from "react";
import { cn } from "@/lib/utils";

export function MatsetsebaneLogo({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradientId = `m-gradient-${uid}`;
  const glowId = `m-glow-${uid}`;

  return (
    <svg
      className={cn("h-10 w-10", className)}
      viewBox="0 0 120 120"
      role="img"
      aria-label="Matsetsebane Mojapelo custom M logo"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradientId} x1="18" x2="104" y1="102" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4cc9ff" />
          <stop offset=".52" stopColor="#ffffff" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <filter id={glowId} x="-20" y="-20" width="160" height="160" colorInterpolationFilters="sRGB">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path d="M18 94V26L38 18L60 61L82 18L102 26V94H82V56L66 88H54L38 56V94H18Z" fill={`url(#${gradientId})`} filter={`url(#${glowId})`} />
      <path d="M18 94L38 56L54 88H66L82 56L102 94" stroke="#DFF7FF" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 26L60 10L90 26" stroke="#4cc9ff" strokeOpacity=".72" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
