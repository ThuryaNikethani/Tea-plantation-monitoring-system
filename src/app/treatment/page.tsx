"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { treatmentGuide, diseaseKeyMap } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

export default function TreatmentPage() {
  const { t } = useTranslation();
  usePageTitle(t("treatment.title"));
  const [active, setActive] = useState(treatmentGuide[0].disease);
  const current = treatmentGuide.find((g) => g.disease === active)!;
  const slug = diseaseKeyMap[current.disease];

  return (
    <div>
      <SectionHeader title={t("treatment.title")} subtitle={t("treatment.subtitle")} />
      <DemoDataBanner note={t("treatment.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardBody className="flex flex-col gap-2">
            {treatmentGuide.map((g) => (
              <button
                key={g.disease}
                onClick={() => setActive(g.disease)}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  active === g.disease
                    ? "bg-tea-600 text-white"
                    : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                )}
              >
                <Image
                  src={`/disease-samples/${diseaseKeyMap[g.disease]}.jpg`}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded-lg object-cover"
                />
                {t(`diseases.${diseaseKeyMap[g.disease]}`)}
              </button>
            ))}
          </CardBody>
        </Card>

        <Card className="xl:col-span-2">
          <CardBody className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">{t("treatment.diseaseLabel")}</p>
              <h3 className="text-xl font-bold text-foreground">{t(`diseases.${slug}`)}</h3>
            </div>
            <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border">
              <Image
                src={`/disease-samples/${slug}.jpg`}
                alt={t(`diseases.${slug}`)}
                fill
                className="object-cover"
              />
            </div>
            <InfoBlock label={t("treatment.symptoms")} text={t(`treatmentGuide.${slug}.symptoms`)} />
            <InfoBlock label={t("treatment.recommendedTreatment")} text={t(`treatmentGuide.${slug}.treatment`)} />
            <InfoBlock label={t("treatment.prevention")} text={t(`treatmentGuide.${slug}.prevention`)} />
            <InfoBlock label={t("treatment.recoveryGuidelines")} text={t(`treatmentGuide.${slug}.recovery`)} />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function InfoBlock({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl bg-surface-muted p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">{label}</p>
      <p className="mt-1.5 text-sm text-foreground">{text}</p>
    </div>
  );
}
