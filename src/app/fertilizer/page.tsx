"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiDroplet, FiCalendar, FiScissors, FiSun } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { soilTypes, teaVarieties, growthStages, soilTypeKeyMap, growthStageKeyMap } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

interface FormValues {
  soilType: string;
  variety: string;
  growthStage: string;
  area: number;
}

interface Recommendation {
  planKey: "young" | "rejuvenation" | "podzolic" | "standard";
  npk: string;
  quantityPerHa: number;
}

function recommend(values: FormValues): Recommendation {
  if (values.growthStage === "Nursery" || values.growthStage === "Young (1-3 yrs)") {
    return { planKey: "young", npk: "20:10:10", quantityPerHa: 220 };
  }
  if (values.growthStage === "Old/Rejuvenation") {
    return { planKey: "rejuvenation", npk: "10:10:20", quantityPerHa: 280 };
  }
  if (values.soilType === "Red Yellow Podzolic") {
    return { planKey: "podzolic", npk: "18:8:20", quantityPerHa: 320 };
  }
  return { planKey: "standard", npk: "18:10:18", quantityPerHa: 300 };
}

export default function FertilizerPage() {
  const { t } = useTranslation();
  usePageTitle(t("fertilizer.title"));
  const { register, handleSubmit, watch } = useForm<FormValues>({
    defaultValues: { soilType: soilTypes[0], variety: teaVarieties[0], growthStage: growthStages[3], area: 4.5 },
  });
  const [rec, setRec] = useState<Recommendation | null>(null);

  function onSubmit(values: FormValues) {
    setRec(recommend(values));
    toast.success(t("fertilizer.toastSuccess"));
  }

  const variety = watch("variety");
  const soilType = watch("soilType");

  return (
    <div>
      <SectionHeader title={t("fertilizer.title")} subtitle={t("fertilizer.subtitle")} />
      <DemoDataBanner note={t("fertilizer.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("fertilizer.plantationDetails")}</h3>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <Field label={t("fertilizer.soilType")}>
                <select {...register("soilType")} className={inputClass}>
                  {soilTypes.map((s) => (
                    <option key={s} value={s}>{t(`soilTypes.${soilTypeKeyMap[s]}`)}</option>
                  ))}
                </select>
              </Field>
              <Field label={t("fertilizer.teaVariety")}>
                <select {...register("variety")} className={inputClass}>
                  {teaVarieties.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </Field>
              <Field label={t("fertilizer.growthStage")}>
                <select {...register("growthStage")} className={inputClass}>
                  {growthStages.map((g) => (
                    <option key={g} value={g}>{t(`growthStages.${growthStageKeyMap[g]}`)}</option>
                  ))}
                </select>
              </Field>
              <Field label={t("fertilizer.blockArea")}>
                <input type="number" step="0.1" className={inputClass} {...register("area", { valueAsNumber: true })} />
              </Field>
              <Button type="submit" className="mt-1 w-full">{t("fertilizer.generateButton")}</Button>
            </form>
          </CardBody>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("fertilizer.recommendedPlan")}</h3>
          </CardHeader>
          <CardBody>
            {!rec ? (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiDroplet size={28} />
                <p className="text-sm">{t("fertilizer.emptyState")}</p>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-tea-50 p-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">{t("fertilizer.recommendedFertilizer")}</p>
                    <p className="text-lg font-bold text-tea-800">{t(`fertilizerPlans.${rec.planKey}.name`)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">{t("fertilizer.npkRatio")}</p>
                    <p className="text-lg font-bold text-tea-800">{rec.npk}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-border p-4">
                    <p className="text-xs font-semibold text-foreground-muted">{t("fertilizer.quantity")}</p>
                    <p className="mt-1 text-xl font-bold text-foreground">{rec.quantityPerHa} kg/ha</p>
                  </div>
                  <div className="rounded-xl border border-border p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground-muted">
                      <FiCalendar size={13} /> {t("fertilizer.applicationSchedule")}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">{t(`fertilizerPlans.${rec.planKey}.schedule`)}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-foreground-muted">
                  {t(`fertilizerPlans.${rec.planKey}.notes`, { variety, soil: t(`soilTypes.${soilTypeKeyMap[soilType]}`).toLowerCase() })}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <PracticeCard
                    icon={FiScissors}
                    sectionLabel={t("fertilizer.pruningCycle")}
                    title={t(`fertilizerPlans.${rec.planKey}.pruning.title`)}
                    schedule={t(`fertilizerPlans.${rec.planKey}.pruning.schedule`)}
                    notes={t(`fertilizerPlans.${rec.planKey}.pruning.notes`)}
                  />
                  <PracticeCard
                    icon={FiDroplet}
                    sectionLabel={t("fertilizer.dolomiteApplication")}
                    title={t(`fertilizerPlans.${rec.planKey}.dolomite.title`)}
                    schedule={t(`fertilizerPlans.${rec.planKey}.dolomite.schedule`)}
                    notes={t(`fertilizerPlans.${rec.planKey}.dolomite.notes`)}
                  />
                  <PracticeCard
                    icon={FiSun}
                    sectionLabel={t("fertilizer.shadeTreeCycle")}
                    title={t(`fertilizerPlans.${rec.planKey}.shade.title`)}
                    schedule={t(`fertilizerPlans.${rec.planKey}.shade.schedule`)}
                    notes={t(`fertilizerPlans.${rec.planKey}.shade.notes`)}
                  />
                  <PracticeCard
                    icon={FiCalendar}
                    sectionLabel={t("fertilizer.foliarApplication")}
                    title={t(`fertilizerPlans.${rec.planKey}.foliar.title`)}
                    schedule={t(`fertilizerPlans.${rec.planKey}.foliar.schedule`)}
                    notes={t(`fertilizerPlans.${rec.planKey}.foliar.notes`)}
                  />
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function PracticeCard({
  icon: Icon,
  sectionLabel,
  title,
  schedule,
  notes,
}: {
  icon: typeof FiScissors;
  sectionLabel: string;
  title: string;
  schedule: string;
  notes: string;
}) {
  return (
    <div className="rounded-xl border border-border p-4">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-tea-600">
        <Icon size={13} /> {sectionLabel}
      </p>
      <p className="mt-1.5 text-sm font-bold text-foreground">{title}</p>
      <p className="mt-1 text-xs font-semibold text-foreground-muted">{schedule}</p>
      <p className="mt-1.5 text-xs text-foreground-muted">{notes}</p>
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
