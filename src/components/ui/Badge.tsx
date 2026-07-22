import { clsx } from "clsx";

export function Badge({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        "bg-white/50 text-sky-800 border border-white/60 backdrop-blur-md",
        "dark:bg-white/10 dark:text-sky-100 dark:border-white/10",
        className
      )}
    >
      {label}
    </span>
  );
}
