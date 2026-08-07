"use client";

import "./chartSetup";
import { Bar } from "react-chartjs-2";
import type { TooltipItem } from "chart.js";
import { useMemo } from "react";
import { usePrefersDark } from "@/lib/usePrefersDark";
import { categorical, chrome } from "@/lib/chartTheme";

export function VarietyYieldChart({
  labels,
  data,
  unit = " kg/ha",
  height = 220,
}: {
  labels: string[];
  data: number[];
  unit?: string;
  height?: number;
}) {
  const dark = usePrefersDark();
  const mode = dark ? "dark" : "light";
  const ink = chrome[mode];

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Yield",
          data,
          backgroundColor: categorical.aqua[mode],
          borderRadius: 4,
          maxBarThickness: 32,
        },
      ],
    }),
    [labels, data, mode]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: ink.surface,
          titleColor: ink.ink,
          bodyColor: ink.inkSecondary,
          borderColor: ink.grid,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx: TooltipItem<"bar">) => `${(ctx.parsed.y ?? 0).toLocaleString()}${unit}`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: ink.inkMuted, font: { size: 11 } }, border: { color: ink.axis } },
        y: { grid: { color: ink.grid }, ticks: { color: ink.inkMuted, font: { size: 11 } }, border: { display: false } },
      },
    }),
    [ink, unit]
  );

  return (
    <div style={{ height }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
