import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full h-10 px-3 rounded-md bg-[var(--card)] border border-[var(--border)]",
        "text-[var(--fg)] placeholder:text-ink-400",
        "focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/30",
        "transition-colors",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-medium text-ink-600 dark:text-paper-200", className)}
      {...props}
    />
  );
}
