"use client";

import { cn } from "@repo/shared/lib/cn";
import { LoaderCircle } from "lucide-react";

type ButtonProps = {
  variant?: "primary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
};

const sizeClass = {
  sm: "h-10 gap-1.5 px-3.5 text-xs",
  md: "h-10 gap-2 px-5 text-sm",
  lg: "h-12 gap-2 px-7 text-base",
};

const variantClass = {
  primary: "glass-button",
  ghost: "bg-white/5 border border-white/15 text-white/70 hover:bg-white/10 hover:text-white/90",
  danger: "glass-button border-red-400/40 text-red-300",
};

export default function Button({
  variant = "primary",
  size = "md",
  isLoading,
  disabled,
  className,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium leading-none whitespace-nowrap transition-all",
        "[&_svg]:shrink-0",
        sizeClass[size],
        variantClass[variant],
        (disabled || isLoading) && "pointer-events-none opacity-50",
        className
      )}
    >
      {isLoading && <LoaderCircle className="animate-spin" size={16} />}
      {children}
    </button>
  );
}
