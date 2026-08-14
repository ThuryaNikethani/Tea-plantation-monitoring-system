"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiTrendingDown, FiDollarSign, FiPercent } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { months, yieldLossTrend } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

interface FormValues {
  expectedYield: number;
  actualYield: number;
  severity: "Low" | "Medium" | "High";
  pricePerKg: number;
}

export default function YieldLossPage() {
  const { t } = useTranslation();
  usePageTitle(t("yieldLoss.title"));
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { expectedYield: 1900, actualYield: 1720, severity: "Medium", pricePerKg: 750 },
  });
  const [result, setResult] = useState<{ lossKg: number; lossPct: number; financial: number } | null>(null);

  function onSubmit(values: FormValues) {
    const lossKg = Math.max(0, values.expectedYield - values.actualYield);
    const lossPct = (lossKg / values.expectedYield) * 100;
    const financial = lossKg * values.pricePerKg;
    setResult({ lossKg, lossPct, financial });
    toast.success(t("yieldLoss.toastSuccess"));
  }

  return (
    <div>
      <SectionHeader title={t("yieldLoss.title")} subtitle={t("yieldLoss.subtitle")} />
      <DemoDataBanner note={t("yieldLoss.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("yieldLoss.lossInputs")}</h3>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Field label={t("yieldLoss.expectedYield")}>
                <input type="number" className={inputClass} {...register("expectedYield", { valueAsNumber: true })} />
              </Field>
              <Field label={t("yieldLoss.actualYield")}>
                <input type="number" className={inputClass} {...register("actualYield", { valueAsNumber: true })} />
              </Field>
              <Field label={t("yieldLoss.diseaseSeverity")}>
                <select {...register("severity")} className={inputClass}>
                  <option value="Low">{t("common.low")}</option>
                  <option value="Medium">{t("common.medium")}</option>
                  <option value="High">{t("common.high")}</option>
                </select>
              </Field>
              <Field label={t("yieldLoss.auctionPrice")}>
                <input type="number" className={inputClass} {...register("pricePerKg", { valueAsNumber: true })} />
              </Field>
              <Button type="submit" className="mt-1 w-full">{t("yieldLoss.estimateButton")}</Button>
            </form>
          </CardBody>
        </Card>

        <div className="flex flex-col gap-4 xl:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label={t("yieldLoss.productionLoss")} value={result ? `${result.lossKg.toLocaleString()} kg` : "—"} icon={FiTrendingDown} tone="danger" />
            <StatCard label={t("yieldLoss.lossPercentage")} value={result ? `${result.lossPct.toFixed(1)}%` : "—"} icon={FiPercent} tone="gold" />
            <StatCard label={t("yieldLoss.financialImpact")} value={result ? `LKR ${result.financial.toLocaleString()}` : "—"} icon={FiDollarSign} tone="info" />
          </div>

          <Card>
            <CardHeader>
              <div>
                <h3 className="font-semibold text-foreground">{t("yieldLoss.trendTitle")}</h3>
                <p className="text-sm text-foreground-muted">{t("yieldLoss.trendSubtitle")}</p>
              </div>
            </CardHeader>
            <CardBody>
              <TrendLineChart labels={months} series={[{ label: t("yieldLoss.seriesLabel"), data: yieldLossTrend, hue: "red", fill: true }]} unit="%" />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

const inputClass = "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{label}</span>
      {children}
    </label>
  );
}
