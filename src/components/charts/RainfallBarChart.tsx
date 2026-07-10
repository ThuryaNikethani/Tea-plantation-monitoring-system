"use client";

import "./chartSetup";
import { Bar } from "react-chartjs-2";
import type { TooltipItem } from "chart.js";
import { useMemo } from "react";
import { usePrefersDark } from "@/lib/usePrefersDark";
import { sequentialBlue, chrome } from "@/lib/chartTheme";

export function RainfallBarChart({
  labels,
  data,
  height = 220,
}: {
  labels: string[];
  data: number[];
  height?: number;
}) {
  const dark = usePrefersDark();
  const ink = chrome[dark ? "dark" : "light"];

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: "Rainfall",
          data,
          backgroundColor: sequentialBlue[400],
          borderRadius: 4,
          maxBarThickness: 28,
        },
      ],
    }),
    [labels, data]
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
            label: (ctx: TooltipItem<"bar">) => `${ctx.parsed.y} mm`,
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { color: ink.inkMuted, font: { size: 11 } }, border: { color: ink.axis } },
        y: { grid: { color: ink.grid }, ticks: { color: ink.inkMuted, font: { size: 11 } }, border: { display: false } },
      },
    }),
    [ink]
  );

  return (
    <div style={{ height }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
