import { cn } from "@/lib/utils";

export default function Badge({ className, variant = "default", children }) {
  const variants = {
    default: "bg-slate-100 text-slate-700",
    primary: "bg-primary/10 text-primary border border-primary/20",
    success: "bg-green-100 text-green-700",
    warning: "bg-amber-100 text-amber-700",
  };

  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-medium inline-block",
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
