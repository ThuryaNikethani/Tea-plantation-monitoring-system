"use client";

import { useState } from "react";
import clsx from "clsx";
import { FiAlertTriangle, FiCloud, FiDroplet, FiScissors, FiCheck } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { notifications as initial, type AppNotification } from "@/lib/mockData";

const typeIcon: Record<AppNotification["type"], typeof FiCloud> = {
  disease: FiAlertTriangle,
  weather: FiCloud,
  fertilizer: FiDroplet,
  harvest: FiScissors,
};

const severityVariant = {
  info: "info",
  warning: "warning",
  danger: "danger",
} as const;

const filters: { key: "all" | AppNotification["type"]; label: string }[] = [
  { key: "all", label: "All" },
  { key: "disease", label: "Disease" },
  { key: "weather", label: "Weather" },
  { key: "fertilizer", label: "Fertilizer" },
  { key: "harvest", label: "Harvest" },
];

export default function NotificationsPage() {
  const [items, setItems] = useState(initial.map((n) => ({ ...n, read: false })));
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");

  const visible = items.filter((n) => filter === "all" || n.type === filter);

  return (
    <div>
      <SectionHeader
        title="Notifications"
        subtitle="Disease alerts, weather warnings, fertilizer and harvest reminders"
        action={
          <button
            onClick={() => setItems((prev) => prev.map((n) => ({ ...n, read: true })))}
            className="text-xs font-semibold text-tea-600 hover:underline"
          >
            Mark all as read
          </button>
        }
      />
      <DemoDataBanner note="Alerts are sample data — connect the notification service (weather + disease-risk triggers) to populate live." />

      <div className="mb-4 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={clsx(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f.key ? "bg-tea-600 text-white" : "bg-surface-muted text-foreground-muted hover:text-foreground"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        <CardBody className="flex flex-col divide-y divide-border p-0">
          {visible.map((n) => {
            const Icon = typeIcon[n.type];
            return (
              <div
                key={n.id}
                className={clsx("flex items-start gap-3 p-4", n.read && "opacity-60")}
              >
                <div
                  className={clsx(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
                    n.severity === "danger" ? "bg-danger-bg text-danger" : n.severity === "warning" ? "bg-warning-bg text-warning" : "bg-info-bg text-info"
                  )}
                >
                  <Icon size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-foreground">{n.title}</p>
                    <Badge variant={severityVariant[n.severity]}>{n.type}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-foreground-muted">{n.message}</p>
                  <p className="mt-1 text-xs text-foreground-muted/70">{n.time}</p>
                </div>
                {!n.read && (
                  <button
                    onClick={() => setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, read: true } : i)))}
                    className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-tea-600 hover:bg-tea-50"
                  >
                    <FiCheck size={13} /> Mark read
                  </button>
                )}
              </div>
            );
          })}
          {visible.length === 0 && (
            <p className="p-6 text-center text-sm text-foreground-muted">No notifications in this category.</p>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
