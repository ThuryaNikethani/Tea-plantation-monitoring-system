"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiTrendingUp } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { months, yieldTrend, teaVarieties, regions } from "@/lib/mockData";

interface FormValues {
  region: string;
  variety: string;
  area: number;
  month: string;
  rainfall: number;
  temperature: number;
}

export default function YieldPredictionPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    defaultValues: { region: regions[0].id, variety: teaVarieties[0], area: 4.5, month: "Jul", rainfall: 180, temperature: 27 },
  });
  const [prediction, setPrediction] = useState<{ perHa: number; perMonth: number } | null>(null);

  function onSubmit(values: FormValues) {
    const base = 1650 + values.rainfall * 0.6 - Math.abs(values.temperature - 24) * 18;
    const perHa = Math.round(base);
    const perMonth = Math.round(perHa * values.area);
    setPrediction({ perHa, perMonth });
    toast.success("Yield prediction generated");
  }

  return (
    <div>
      <SectionHeader title="Yield Prediction" subtitle="Estimate expected tea yield from plantation and environmental factors" />
      <DemoDataBanner note="Prediction uses a placeholder formula. Swap in the trained Gradient Boosting / XGBoost regressor once ready." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardHeader>
            <h3 className="font-semibold text-foreground">Plantation Inputs</h3>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Field label="Region / Division">
                <select {...register("region")} className={selectClass}>
                  {regions.map((r) => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </Field>

              <Field label="Tea Variety">
                <select {...register("variety")} className={selectClass}>
                  {teaVarieties.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </Field>

              <Field label="Plantation Area (ha)" error={errors.area?.message}>
                <input type="number" step="0.1" className={inputClass} {...register("area", { required: "Required", valueAsNumber: true, min: 0.1 })} />
              </Field>

              <Field label="Target Month">
                <select {...register("month")} className={selectClass}>
                  {months.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </Field>

              <Field label="Expected Rainfall (mm)">
                <input type="number" className={inputClass} {...register("rainfall", { valueAsNumber: true })} />
              </Field>

              <Field label="Avg. Temperature (°C)">
                <input type="number" step="0.1" className={inputClass} {...register("temperature", { valueAsNumber: true })} />
              </Field>

              <Button type="submit" className="mt-1 w-full">Predict Yield</Button>
            </form>
          </CardBody>
        </Card>

        <div className="flex flex-col gap-4 xl:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard
              label="Predicted Yield (per ha)"
              value={prediction ? `${prediction.perHa.toLocaleString()} kg/ha` : "—"}
              icon={FiTrendingUp}
              tone="tea"
            />
            <StatCard
              label="Predicted Yield (block/month)"
              value={prediction ? `${prediction.perMonth.toLocaleString()} kg` : "—"}
              icon={FiTrendingUp}
              tone="gold"
            />
          </div>

          <Card>
            <CardHeader>
              <div>
                <h3 className="font-semibold text-foreground">Historical Yield Trend</h3>
                <p className="text-sm text-foreground-muted">kg/ha over the last 12 months</p>
              </div>
            </CardHeader>
            <CardBody>
              <TrendLineChart labels={months} series={[{ label: "Yield (kg/ha)", data: yieldTrend, hue: "aqua", fill: true }]} />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

const selectClass = "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none";
const inputClass = selectClass;

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}
