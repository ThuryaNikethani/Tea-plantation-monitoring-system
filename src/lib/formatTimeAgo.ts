import type { TFunction } from "i18next";

export function formatTimeAgo(hoursAgo: number, t: TFunction) {
  if (hoursAgo < 24) return t("common.hoursAgo", { count: hoursAgo });
  return t("common.daysAgo", { count: Math.floor(hoursAgo / 24) });
}
