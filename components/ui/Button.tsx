"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "gold";
type Size = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-ink-800 text-paper-100 hover:bg-ink-600 active:bg-ink-900 disabled:bg-ink-400",
  secondary:
    "bg-paper-200 text-ink-800 hover:bg-paper-100 border border-ink-200",
  ghost:
    "bg-transparent text-ink-800 hover:bg-paper-200 dark:text-paper-100 dark:hover:bg-ink-600",
  danger:
    "bg-dansha-500 text-paper-100 hover:bg-dansha-400 active:bg-dansha-600",
  gold:
    "bg-gradient-to-b from-gold-400 to-gold-600 text-ink-900 hover:brightness-110 active:brightness-95 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 px-3 text-sm rounded-md",
  md: "h-10 px-4 text-base rounded-md",
  lg: "h-12 px-6 text-lg rounded-lg",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
