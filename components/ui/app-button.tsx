"use client";

import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type Variant = "default" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface AppButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  size?: Size;
}

const variantStyles: Record<Variant, string> = {
  default: "bg-secondary text-foreground border border-foreground/20 hover:bg-secondary/70",
  outline: "bg-transparent text-foreground border border-foreground/20 hover:bg-sidebar-accent",
  ghost: "bg-transparent text-muted-foreground border border-transparent hover:bg-sidebar-accent hover:text-foreground",
};

const sizeStyles: Record<Size, string> = {
  sm: "h-7 px-3 text-xs",
  md: "h-9 px-4 text-sm",
  lg: "h-11 px-6 text-base",
};

export function AppButton({
  className,
  variant = "default",
  size = "md",
  ...props
}: AppButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded font-semibold tracking-wide transition-colors cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    />
  );
}
