import clsx from "clsx";
import type { HTMLAttributes } from "react";

type Variant = "success" | "warning" | "danger" | "info" | "neutral" | "tea";

const styles: Record<Variant, string> = {
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  info: "bg-info-bg text-info",
  neutral: "bg-surface-muted text-foreground-muted",
  tea: "bg-tea-100 text-tea-700",
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}

export function riskVariant(level: "Low" | "Medium" | "High"): Variant {
  if (level === "Low") return "success";
  if (level === "Medium") return "warning";
  return "danger";
}
