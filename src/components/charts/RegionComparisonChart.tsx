"use client";

import "./chartSetup";
import { Bar } from "react-chartjs-2";
import type { TooltipItem } from "chart.js";
import { useMemo } from "react";
import { usePrefersDark } from "@/lib/usePrefersDark";
import { categorical, chrome } from "@/lib/chartTheme";

interface Series {
  label: string;
  data: number[];
  hue: keyof typeof categorical;
}

export function RegionComparisonChart({
  labels,
  series,
  height = 260,
}: {
  labels: string[];
  series: Series[];
  height?: number;
}) {
  const dark = usePrefersDark();
  const mode = dark ? "dark" : "light";
  const ink = chrome[mode];

  const data = useMemo(
    () => ({
      labels,
      datasets: series.map((s) => ({
        label: s.label,
        data: s.data,
        backgroundColor: categorical[s.hue][mode],
        borderRadius: 4,
        maxBarThickness: 22,
      })),
    }),
    [labels, series, mode]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "top" as const,
          align: "end" as const,
          labels: { color: ink.inkSecondary, usePointStyle: true, boxHeight: 8, boxWidth: 8, font: { size: 12 } },
        },
        tooltip: {
          backgroundColor: ink.surface,
          titleColor: ink.ink,
          bodyColor: ink.inkSecondary,
          borderColor: ink.grid,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx: TooltipItem<"bar">) => `${ctx.dataset.label}: ${ctx.parsed.y}%`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: ink.inkMuted, font: { size: 11 } }, border: { color: ink.axis } },
        y: {
          grid: { color: ink.grid },
          ticks: { color: ink.inkMuted, font: { size: 11 }, callback: (v: number | string) => `${v}%` },
          border: { display: false },
          max: 100,
          beginAtZero: true,
        },
      },
    }),
    [ink]
  );

  return (
    <div style={{ height }}>
      <Bar data={data} options={options} />
    </div>
  );
}
