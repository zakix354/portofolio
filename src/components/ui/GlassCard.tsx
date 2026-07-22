import { clsx } from "clsx";
import type { ReactNode } from "react";

export function GlassCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) {
  return (
    <Tag
      className={clsx(
        "rounded-2xl border backdrop-blur-md transition-colors",
        "bg-white/40 border-white/50 shadow-glass",
        "dark:bg-white/5 dark:border-white/10 dark:shadow-glass-dark",
        className
      )}
    >
      {children}
    </Tag>
  );
}
