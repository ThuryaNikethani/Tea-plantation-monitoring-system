"use client";

import "./chartSetup";
import { Line } from "react-chartjs-2";
import type { TooltipItem } from "chart.js";
import { useMemo } from "react";
import { usePrefersDark } from "@/lib/usePrefersDark";
import { categorical, chrome } from "@/lib/chartTheme";

interface Series {
  label: string;
  data: number[];
  hue: keyof typeof categorical;
  fill?: boolean;
}

export function TrendLineChart({
  labels,
  series,
  unit = "",
  height = 220,
}: {
  labels: string[];
  series: Series[];
  unit?: string;
  height?: number;
}) {
  const dark = usePrefersDark();
  const mode = dark ? "dark" : "light";
  const ink = chrome[mode];

  const data = useMemo(
    () => ({
      labels,
      datasets: series.map((s) => {
        const color = categorical[s.hue][mode];
        return {
          label: s.label,
          data: s.data,
          borderColor: color,
          backgroundColor: s.fill ? color + "22" : color,
          fill: !!s.fill,
          tension: 0.35,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 5,
          pointHoverBackgroundColor: color,
          pointHoverBorderColor: ink.surface,
          pointHoverBorderWidth: 2,
        };
      }),
    }),
    [labels, series, mode, ink.surface]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index" as const, intersect: false },
      plugins: {
        legend: {
          display: series.length > 1,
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
            label: (ctx: TooltipItem<"line">) =>
              `${ctx.dataset.label}: ${(ctx.parsed.y ?? 0).toLocaleString()}${unit}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: ink.inkMuted, font: { size: 11 } },
          border: { color: ink.axis },
        },
        y: {
          grid: { color: ink.grid },
          ticks: { color: ink.inkMuted, font: { size: 11 } },
          border: { display: false },
        },
      },
    }),
    [ink, series.length, unit]
  );

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}
