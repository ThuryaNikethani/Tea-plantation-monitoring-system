"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiDroplet, FiCalendar } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { soilTypes, teaVarieties, growthStages } from "@/lib/mockData";

interface FormValues {
  soilType: string;
  variety: string;
  growthStage: string;
  area: number;
}

interface Recommendation {
  fertilizer: string;
  npk: string;
  quantityPerHa: number;
  schedule: string;
  notes: string;
}

function recommend(values: FormValues): Recommendation {
  if (values.growthStage === "Nursery" || values.growthStage === "Young (1-3 yrs)") {
    return {
      fertilizer: "Urea-based Young Tea Mixture",
      npk: "20:10:10",
      quantityPerHa: 220,
      schedule: "Every 6 weeks during active growth",
      notes: "Split doses reduce leaching risk on young root systems; avoid application right before heavy rain.",
    };
  }
  if (values.growthStage === "Old/Rejuvenation") {
    return {
      fertilizer: "Rejuvenation Mixture with organic compost",
      npk: "10:10:20",
      quantityPerHa: 280,
      schedule: "Quarterly, aligned with pruning cycle",
      notes: "Higher potassium supports recovery after hard pruning; combine with organic matter for soil structure.",
    };
  }
  if (values.soilType === "Red Yellow Podzolic") {
    return {
      fertilizer: "Mature Tea Mixture (acid soil variant)",
      npk: "18:8:20",
      quantityPerHa: 320,
      schedule: "4 rounds/year — Jan, Apr, Jul, Oct",
      notes: "Podzolic soils are prone to nutrient leaching — apply in split rounds and monitor soil pH annually.",
    };
  }
  return {
    fertilizer: "Standard Mature Tea Mixture",
    npk: "18:10:18",
    quantityPerHa: 300,
    schedule: "4 rounds/year — Jan, Apr, Jul, Oct",
    notes: `Suitable for ${values.variety} on ${values.soilType.toLowerCase()} soils at mature growth stage.`,
  };
}

export default function FertilizerPage() {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: { soilType: soilTypes[0], variety: teaVarieties[0], growthStage: growthStages[3], area: 4.5 },
  });
  const [rec, setRec] = useState<Recommendation | null>(null);

  function onSubmit(values: FormValues) {
    setRec(recommend(values));
    toast.success("Fertilizer recommendation ready");
  }

  return (
    <div>
      <SectionHeader title="Fertilizer Recommendation" subtitle="Rule-based plan from soil condition, variety, age and growth stage" />
      <DemoDataBanner note="Recommendation rules are illustrative placeholders — to be replaced with TRI-approved fertilizer guidelines and company records." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Plantation Details</h3>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Field label="Soil Type">
                <select {...register("soilType")} className={inputClass}>
                  {soilTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Tea Variety">
                <select {...register("variety")} className={inputClass}>
                  {teaVarieties.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </Field>
              <Field label="Growth Stage">
                <select {...register("growthStage")} className={inputClass}>
                  {growthStages.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </Field>
              <Field label="Block Area (ha)">
                <input type="number" step="0.1" className={inputClass} {...register("area", { valueAsNumber: true })} />
              </Field>
              <Button type="submit" className="mt-1 w-full">Generate Recommendation</Button>
            </form>
          </CardBody>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-foreground">Recommended Plan</h3>
          </CardHeader>
          <CardBody>
            {!rec ? (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiDroplet size={28} />
                <p className="text-sm">Fill in plantation details to generate a fertilizer plan.</p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-tea-50 p-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">Recommended Fertilizer</p>
                    <p className="text-lg font-bold text-tea-800">{rec.fertilizer}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">NPK Ratio</p>
                    <p className="text-lg font-bold text-tea-800">{rec.npk}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-4">
                    <p className="text-xs font-semibold text-foreground-muted">Quantity</p>
                    <p className="mt-1 text-xl font-bold text-foreground">{rec.quantityPerHa} kg/ha</p>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground-muted">
                      <FiCalendar size={13} /> Application Schedule
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{rec.schedule}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-foreground-muted">{rec.notes}</p>
              </div>
            )}
          </CardBody>
        </Card>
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
