import clsx from "clsx";
import type { IconType } from "react-icons";
import { Card } from "./Card";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "flat";
  icon: IconType;
  tone?: "tea" | "gold" | "info" | "danger";
}

const toneStyles = {
  tea: "bg-tea-100 text-tea-700",
  gold: "bg-gold-100 text-gold-600",
  info: "bg-info-bg text-info",
  danger: "bg-danger-bg text-danger",
};

export function StatCard({ label, value, delta, trend = "flat", icon: Icon, tone = "tea" }: StatCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-foreground-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
        </div>
        <div className={clsx("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", toneStyles[tone])}>
          <Icon size={18} />
        </div>
      </div>
      {delta && (
        <p
          className={clsx(
            "mt-3 text-xs font-semibold",
            trend === "up" && "text-success",
            trend === "down" && "text-danger",
            trend === "flat" && "text-foreground-muted"
          )}
        >
          {delta}
        </p>
      )}
    </Card>
  );
}
