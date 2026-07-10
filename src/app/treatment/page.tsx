"use client";

import { useState } from "react";
import clsx from "clsx";
import { FiActivity } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { treatmentGuide } from "@/lib/mockData";

export default function TreatmentPage() {
  const [active, setActive] = useState(treatmentGuide[0].disease);
  const current = treatmentGuide.find((t) => t.disease === active)!;

  return (
    <div>
      <SectionHeader title="Treatment & Management Guide" subtitle="Disease treatment, prevention and recovery guidance" />
      <DemoDataBanner note="Guidance shown is illustrative agronomic content — to be reviewed and replaced with TRI / company-approved protocols." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-1">
          <CardBody className="flex flex-col gap-2">
            {treatmentGuide.map((t) => (
              <button
                key={t.disease}
                onClick={() => setActive(t.disease)}
                className={clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  active === t.disease
                    ? "bg-tea-600 text-white"
                    : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                )}
              >
                <FiActivity size={16} className="shrink-0" />
                {t.disease}
              </button>
            ))}
          </CardBody>
        </Card>

        <Card className="xl:col-span-2">
          <CardBody className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">Disease</p>
              <h3 className="text-xl font-bold text-foreground">{current.disease}</h3>
            </div>
            <InfoBlock label="Symptoms" text={current.symptoms} />
            <InfoBlock label="Recommended Treatment" text={current.treatment} />
            <InfoBlock label="Prevention" text={current.prevention} />
            <InfoBlock label="Recovery Guidelines" text={current.recovery} />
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
