"use client";

import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

export function GradientText({
  children,
  className = "",
  variant = "aurora",
}: {
  children: ReactNode;
  className?: string;
  variant?: "aurora" | "fire" | "ocean" | "cosmic";
}) {
  const gradients: Record<string, string> = {
    aurora: "linear-gradient(90deg, #7dd3fc, #c4b5fd, #f0abfc, #7dd3fc)",
    fire: "linear-gradient(90deg, #fde68a, #fb923c, #f87171, #fde68a)",
    ocean: "linear-gradient(90deg, #93c5fd, #5eead4, #6ee7b7, #93c5fd)",
    cosmic: "linear-gradient(90deg, #c4b5fd, #f0abfc, #fda4af, #c4b5fd)",
  };

  return (
    <span
      className={cn("inline-block bg-clip-text text-transparent", className)}
      style={{
        backgroundImage: gradients[variant],
        backgroundSize: "200% auto",
        animation: "gradient-flow 4s linear infinite",
      }}
    >
      {children}
    </span>
  );
}
