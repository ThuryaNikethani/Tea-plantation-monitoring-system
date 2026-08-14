"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { FiAlertTriangle, FiCloud, FiDroplet, FiScissors, FiCheck } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { notifications as initial, type AppNotification } from "@/lib/mockData";
import { formatTimeAgo } from "@/lib/formatTimeAgo";
import { usePageTitle } from "@/lib/usePageTitle";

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

const filterKeys: { key: "all" | AppNotification["type"]; labelKey: string }[] = [
  { key: "all", labelKey: "notificationsPage.filterAll" },
  { key: "disease", labelKey: "notificationsPage.filterDisease" },
  { key: "weather", labelKey: "notificationsPage.filterWeather" },
  { key: "fertilizer", labelKey: "notificationsPage.filterFertilizer" },
  { key: "harvest", labelKey: "notificationsPage.filterHarvest" },
];

export default function NotificationsPage() {
  const { t } = useTranslation();
  usePageTitle(t("notificationsPage.title"));
  const [items, setItems] = useState(initial.map((n) => ({ ...n, read: false })));
  const [filter, setFilter] = useState<(typeof filterKeys)[number]["key"]>("all");

  const visible = items.filter((n) => filter === "all" || n.type === filter);

  return (
    <div>
      <SectionHeader
        title={t("notificationsPage.title")}
        subtitle={t("notificationsPage.subtitle")}
        action={
          <button
            onClick={() => setItems((prev) => prev.map((n) => ({ ...n, read: true })))}
            className="text-xs font-semibold text-tea-600 hover:underline"
          >
            {t("common.markAllRead")}
          </button>
        }
      />
      <DemoDataBanner note={t("notificationsPage.demoNote") ?? undefined} />

      <div className="mb-4 flex flex-wrap gap-2">
        {filterKeys.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={clsx(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f.key ? "bg-tea-600 text-white" : "bg-surface-muted text-foreground-muted hover:text-foreground"
            )}
          >
            {t(f.labelKey)}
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
                    <p className="text-sm font-semibold text-foreground">{t(`notificationsData.${n.id}.title`)}</p>
                    <Badge variant={severityVariant[n.severity]}>{t(`notificationsPage.filter${n.type.charAt(0).toUpperCase()}${n.type.slice(1)}`)}</Badge>
                  </div>
                  <p className="mt-0.5 text-sm text-foreground-muted">{t(`notificationsData.${n.id}.message`)}</p>
                  <p className="mt-1 text-xs text-foreground-muted/70">{formatTimeAgo(n.hoursAgo, t)}</p>
                </div>
                {!n.read && (
                  <button
                    onClick={() => setItems((prev) => prev.map((i) => (i.id === n.id ? { ...i, read: true } : i)))}
                    className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-tea-600 hover:bg-tea-50"
                  >
                    <FiCheck size={13} /> {t("common.markRead")}
                  </button>
                )}
              </div>
            );
          })}
          {visible.length === 0 && (
            <p className="p-6 text-center text-sm text-foreground-muted">{t("notificationsPage.empty")}</p>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
