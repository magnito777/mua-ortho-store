'use client';

import { cn } from "@/lib/utils";

export default function Card({ className, children, hover = true }) {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-medical-border overflow-hidden transition-transform duration-300 medical-shadow",
        hover ? "hover:-translate-y-1" : "",
        className
      )}
    >
      {children}
    </div>
  );
}
