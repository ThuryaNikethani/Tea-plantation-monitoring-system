"use client";

import "./chartSetup";
import { Doughnut } from "react-chartjs-2";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { usePrefersDark } from "@/lib/usePrefersDark";
import { categorical, diseaseColorMap, chrome } from "@/lib/chartTheme";
import { diseaseKeyMap, type diseaseClasses as DiseaseClasses } from "@/lib/mockData";

export function DiseaseDoughnutChart({
  classes,
  height = 260,
}: {
  classes: typeof DiseaseClasses;
  height?: number;
}) {
  const { t } = useTranslation();
  const dark = usePrefersDark();
  const mode = dark ? "dark" : "light";
  const ink = chrome[mode];
  const total = classes.reduce((sum, c) => sum + c.count, 0);

  const data = useMemo(
    () => ({
      labels: classes.map((c) => c.name),
      datasets: [
        {
          data: classes.map((c) => c.count),
          backgroundColor: classes.map((c) => categorical[diseaseColorMap[c.name]][mode]),
          borderColor: ink.surface,
          borderWidth: 2,
          hoverOffset: 6,
        },
      ],
    }),
    [classes, mode, ink.surface]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: "62%",
      plugins: {
        legend: {
          position: "right" as const,
          labels: {
            color: "#ffffff",
            usePointStyle: true,
            boxHeight: 8,
            boxWidth: 8,
            font: { size: 12 },
            generateLabels: (chart: import("chart.js").Chart) => {
              const ds = chart.data.datasets[0];
              return (chart.data.labels as string[]).map((label, i) => {
                const value = ds.data[i] as number;
                const pct = ((value / total) * 100).toFixed(0);
                return {
                  text: `${t(`diseases.${diseaseKeyMap[label]}`)} — ${pct}%`,
                  fillStyle: (ds.backgroundColor as string[])[i],
                  strokeStyle: (ds.backgroundColor as string[])[i],
                  fontColor: "#ffffff",
                  index: i,
                };
              });
            },
          },
        },
        tooltip: {
          backgroundColor: ink.surface,
          titleColor: ink.ink,
          bodyColor: ink.inkSecondary,
          borderColor: ink.grid,
          borderWidth: 1,
          padding: 10,
          callbacks: {
            label: (ctx: { label?: string; parsed: number }) =>
              `${t(`diseases.${diseaseKeyMap[ctx.label ?? ""]}`)}: ${ctx.parsed} samples (${((ctx.parsed / total) * 100).toFixed(1)}%)`,
          },
        },
      },
    }),
    [ink, total, t]
  );

  return (
    <div style={{ height }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}
