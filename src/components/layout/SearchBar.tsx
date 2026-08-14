"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiSearch, FiMapPin, FiFileText, FiActivity } from "react-icons/fi";
import { regions, reportTypes, treatmentGuide, diseaseKeyMap, zoneKeyMap } from "@/lib/mockData";

interface SearchResult {
  id: string;
  label: string;
  sublabel: string;
  href: string;
  icon: typeof FiMapPin;
}

export default function SearchBar() {
  const { t } = useTranslation();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const regionResults: SearchResult[] = regions
      .filter(
        (r) =>
          t(`regions.${r.id}.name`).toLowerCase().includes(q) ||
          t(`regions.${r.id}.district`).toLowerCase().includes(q)
      )
      .map((r) => ({
        id: `region-${r.id}`,
        label: t(`regions.${r.id}.name`),
        sublabel: `${t(`regions.${r.id}.district`)} · ${t(`common.${zoneKeyMap[r.zone]}`)}`,
        href: `/regions/${r.id}`,
        icon: FiMapPin,
      }));

    const diseaseResults: SearchResult[] = treatmentGuide
      .filter((g) => t(`diseases.${diseaseKeyMap[g.disease]}`).toLowerCase().includes(q))
      .map((g) => ({
        id: `disease-${g.disease}`,
        label: t(`diseases.${diseaseKeyMap[g.disease]}`),
        sublabel: t("searchTreatmentHint"),
        href: "/treatment",
        icon: FiActivity,
      }));

    const reportResults: SearchResult[] = reportTypes
      .filter((r) => t(`reportsData.${r.id}.title`).toLowerCase().includes(q))
      .map((r) => ({
        id: `report-${r.id}`,
        label: t(`reportsData.${r.id}.title`),
        sublabel: t("searchReportHint"),
        href: "/reports",
        icon: FiFileText,
      }));

    return [...regionResults, ...diseaseResults, ...reportResults].slice(0, 8);
  }, [query, t]);

  function handleSelect(href: string) {
    setQuery("");
    setOpen(false);
    router.push(href);
  }

  return (
    <div className="relative ml-0 flex-1 sm:ml-4 sm:max-w-md" ref={ref}>
      <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" size={16} />
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => query && setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        placeholder={t("search") ?? ""}
        className="w-full rounded-xl border border-border bg-surface-muted py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-foreground-muted/70 focus:border-tea-400 focus:outline-none"
      />
      {open && query && (
        <div className="absolute left-0 right-0 z-20 mt-2 max-h-80 overflow-y-auto rounded-xl border border-border bg-surface shadow-[var(--shadow-soft)]">
          {results.length === 0 ? (
            <p className="px-3.5 py-3 text-sm text-foreground-muted">{t("searchNoResults")}</p>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelect(r.href)}
                className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm hover:bg-surface-muted"
              >
                <r.icon size={14} className="shrink-0 text-foreground-muted" />
                <span className="min-w-0">
                  <span className="block truncate font-medium text-foreground">{r.label}</span>
                  <span className="block truncate text-xs text-foreground-muted">{r.sublabel}</span>
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
