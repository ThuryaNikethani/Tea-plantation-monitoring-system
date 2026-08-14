"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { calendarEvents, type CalendarEventType } from "@/lib/calendarEvents";
import { usePageTitle } from "@/lib/usePageTitle";

const eventVariant: Record<CalendarEventType, "success" | "tea" | "warning" | "info" | "neutral"> = {
  harvest: "success",
  fertilizer: "tea",
  pruning: "warning",
  dolomite: "info",
  foliar: "neutral",
};

const dotColor: Record<CalendarEventType, string> = {
  harvest: "bg-success",
  fertilizer: "bg-tea-600",
  pruning: "bg-warning",
  dolomite: "bg-info",
  foliar: "bg-foreground-muted",
};

const EVENT_TYPES: CalendarEventType[] = ["harvest", "fertilizer", "pruning", "dolomite", "foliar"];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function addDays(d: Date, days: number) {
  const r = new Date(d);
  r.setDate(r.getDate() + days);
  return r;
}
function isoDate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatMonthLabel(date: Date, lang: string) {
  try {
    return new Intl.DateTimeFormat(lang, { month: "long", year: "numeric" }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(date);
  }
}

function formatDayLabel(date: Date, lang: string) {
  try {
    return new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long" }).format(date);
  } catch {
    return new Intl.DateTimeFormat("en", { weekday: "long", day: "numeric", month: "long" }).format(date);
  }
}

function getWeekdayLabels(lang: string) {
  const mondayRef = new Date(2024, 0, 1); // a known Monday
  try {
    return Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(lang, { weekday: "short" }).format(addDays(mondayRef, i)));
  } catch {
    return ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  }
}

export default function CalendarPage() {
  const { t, i18n } = useTranslation();
  usePageTitle(t("calendar.title"));
  const [today, setToday] = useState<Date | null>(null);
  const [viewMonth, setViewMonth] = useState<{ year: number; month: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  useEffect(() => {
    const now = startOfDay(new Date());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync of wall-clock "today" on mount, avoids server/client date hydration mismatch
    setToday(now);
    setViewMonth({ year: now.getFullYear(), month: now.getMonth() });
    setSelectedDate(isoDate(now));
  }, []);

  const eventsByDate = useMemo(() => {
    if (!today) return new Map<string, typeof calendarEvents>();
    const map = new Map<string, typeof calendarEvents>();
    for (const e of calendarEvents) {
      const key = isoDate(addDays(today, e.offsetDays));
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(e);
    }
    return map;
  }, [today]);

  if (!today || !viewMonth) {
    return (
      <div>
        <SectionHeader title={t("calendar.title")} subtitle={t("calendar.subtitle")} />
        <DemoDataBanner note={t("calendar.demoNote") ?? undefined} />
      </div>
    );
  }

  const monthStart = new Date(viewMonth.year, viewMonth.month, 1);
  const monthLabel = formatMonthLabel(monthStart, i18n.language);
  const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
  const leadingBlanks = (monthStart.getDay() + 6) % 7;
  const weekdayLabels = getWeekdayLabels(i18n.language);

  const cells: (Date | null)[] = [
    ...Array(leadingBlanks).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(viewMonth.year, viewMonth.month, i + 1)),
  ];

  function goToMonth(delta: number) {
    setViewMonth((v) => {
      if (!v) return v;
      const d = new Date(v.year, v.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  const todayKey = isoDate(today);
  const selectedEvents = (selectedDate ? eventsByDate.get(selectedDate) : undefined) ?? [];

  return (
    <div>
      <SectionHeader title={t("calendar.title")} subtitle={t("calendar.subtitle")} />
      <DemoDataBanner note={t("calendar.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div className="flex w-full items-center justify-between">
              <h3 className="font-semibold capitalize text-foreground">{monthLabel}</h3>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToMonth(-1)}
                  className="rounded-lg p-1.5 text-foreground-muted hover:bg-surface-muted"
                  aria-label={t("calendar.prevMonth")}
                >
                  <FiChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewMonth({ year: today.getFullYear(), month: today.getMonth() });
                    setSelectedDate(todayKey);
                  }}
                  className="rounded-lg px-2.5 py-1 text-xs font-semibold text-tea-600 hover:bg-tea-50"
                >
                  {t("calendar.today")}
                </button>
                <button
                  type="button"
                  onClick={() => goToMonth(1)}
                  className="rounded-lg p-1.5 text-foreground-muted hover:bg-surface-muted"
                  aria-label={t("calendar.nextMonth")}
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-foreground-muted">
              {weekdayLabels.map((w, i) => (
                <div key={`${w}-${i}`} className="py-1.5">
                  {w}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {cells.map((date, idx) => {
                if (!date) return <div key={`blank-${idx}`} />;
                const key = isoDate(date);
                const dayEvents = eventsByDate.get(key) ?? [];
                const isToday = key === todayKey;
                const isSelected = key === selectedDate;
                return (
                  <button
                    type="button"
                    key={key}
                    onClick={() => setSelectedDate(key)}
                    className={`flex min-h-16 flex-col items-start gap-1 rounded-lg border p-1.5 text-left transition-colors ${
                      isSelected ? "border-tea-500 bg-tea-50" : "border-transparent hover:bg-surface-muted"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                        isToday ? "bg-tea-600 font-bold text-white" : "text-foreground"
                      }`}
                    >
                      {date.getDate()}
                    </span>
                    <div className="flex flex-wrap gap-0.5">
                      {dayEvents.slice(0, 4).map((e) => (
                        <span key={e.id} className={`h-1.5 w-1.5 rounded-full ${dotColor[e.type]}`} />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">
              {selectedDate ? formatDayLabel(new Date(`${selectedDate}T00:00:00`), i18n.language) : t("calendar.selectDay")}
            </h3>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            {selectedEvents.length === 0 && <p className="text-sm text-foreground-muted">{t("calendar.noEvents")}</p>}
            {selectedEvents.map((e) => (
              <div key={e.id} className="rounded-xl border border-border p-3">
                <Badge variant={eventVariant[e.type]}>{t(`calendar.eventTypes.${e.type}`)}</Badge>
                <p className="mt-2 text-sm font-medium text-foreground">{t(`regions.${e.regionId}.name`)}</p>
              </div>
            ))}

            <div className="mt-2 border-t border-border pt-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground-muted">{t("calendar.legend")}</p>
              <div className="flex flex-col gap-1.5">
                {EVENT_TYPES.map((type) => (
                  <div key={type} className="flex items-center gap-2 text-xs text-foreground-muted">
                    <span className={`h-2 w-2 rounded-full ${dotColor[type]}`} />
                    {t(`calendar.eventTypes.${type}`)}
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
