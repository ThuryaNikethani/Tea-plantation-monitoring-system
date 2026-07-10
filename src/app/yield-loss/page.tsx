"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiTrendingDown, FiDollarSign, FiPercent } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { months, yieldLossTrend } from "@/lib/mockData";

interface FormValues {
  expectedYield: number;
  actualYield: number;
  severity: "Low" | "Medium" | "High";
  pricePerKg: number;
}

export default function YieldLossPage() {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { expectedYield: 1900, actualYield: 1720, severity: "Medium", pricePerKg: 750 },
  });
  const [result, setResult] = useState<{ lossKg: number; lossPct: number; financial: number } | null>(null);

  function onSubmit(values: FormValues) {
    const lossKg = Math.max(0, values.expectedYield - values.actualYield);
    const lossPct = (lossKg / values.expectedYield) * 100;
    const financial = lossKg * values.pricePerKg;
    setResult({ lossKg, lossPct, financial });
    toast.success("Yield loss estimated");
  }

  return (
    <div>
      <SectionHeader title="Yield Loss Prediction" subtitle="Estimate production loss and its financial impact" />
      <DemoDataBanner note="Financial impact uses an illustrative LKR 750/kg auction price — replace with the factory's actual rate." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <h3 className="font-semibold text-foreground">Loss Inputs</h3>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Field label="Expected Yield (kg)">
                <input type="number" className={inputClass} {...register("expectedYield", { valueAsNumber: true })} />
              </Field>
              <Field label="Actual Yield (kg)">
                <input type="number" className={inputClass} {...register("actualYield", { valueAsNumber: true })} />
              </Field>
              <Field label="Disease Severity">
                <select {...register("severity")} className={inputClass}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </Field>
              <Field label="Auction Price (LKR/kg)">
                <input type="number" className={inputClass} {...register("pricePerKg", { valueAsNumber: true })} />
              </Field>
              <Button type="submit" className="mt-1 w-full">Estimate Loss</Button>
            </form>
          </CardBody>
        </Card>

        <div className="flex flex-col gap-4 xl:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Production Loss" value={result ? `${result.lossKg.toLocaleString()} kg` : "—"} icon={FiTrendingDown} tone="danger" />
            <StatCard label="Loss Percentage" value={result ? `${result.lossPct.toFixed(1)}%` : "—"} icon={FiPercent} tone="gold" />
            <StatCard label="Financial Impact" value={result ? `LKR ${result.financial.toLocaleString()}` : "—"} icon={FiDollarSign} tone="info" />
          </div>

          <Card>
            <CardHeader>
              <div>
                <h3 className="font-semibold text-foreground">Yield Loss Trend</h3>
                <p className="text-sm text-foreground-muted">Estimated monthly loss (%) over the last 12 months</p>
              </div>
            </CardHeader>
            <CardBody>
              <TrendLineChart labels={months} series={[{ label: "Yield Loss (%)", data: yieldLossTrend, hue: "red", fill: true }]} unit="%" />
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
