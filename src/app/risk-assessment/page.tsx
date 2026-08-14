"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { RegionComparisonChart } from "@/components/charts/RegionComparisonChart";
import { regions, riskKeyMap, zoneKeyMap } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

function FactorBar({ label, value, tone }: { label: string; value: number; tone: "danger" | "info" | "gold" }) {
  const barColor = tone === "danger" ? "bg-danger" : tone === "info" ? "bg-info" : "bg-gold-500";
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-foreground-muted">{label}</span>
        <span className="font-semibold text-foreground">{value}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function RiskAssessmentPage() {
  const { t } = useTranslation();
  usePageTitle(t("risk.title"));
  return (
    <div>
      <SectionHeader title={t("risk.title")} subtitle={t("risk.subtitle")} />
      <DemoDataBanner note={t("risk.demoNote") ?? undefined} />

      <Card className="mb-4">
        <CardHeader>
          <div>
            <h3 className="font-semibold text-foreground">{t("risk.comparisonTitle")}</h3>
            <p className="text-sm text-foreground-muted">{t("risk.comparisonSubtitle")}</p>
          </div>
        </CardHeader>
        <CardBody>
          <RegionComparisonChart
            labels={regions.map((r) => t(`regions.${r.id}.name`))}
            series={[
              {
                label: t("risk.diseaseActivity"),
                hue: "red",
                data: regions.map((r) => Math.min(100, Math.round(r.diseaseActivity * 1.6))),
              },
              {
                label: t("risk.rainfallStress"),
                hue: "blue",
                data: regions.map((r) => Math.min(100, Math.round(r.rainfall7d / 2))),
              },
              {
                label: t("risk.humidityStress"),
                hue: "yellow",
                data: regions.map((r) => (r.risk === "High" ? 82 : r.risk === "Medium" ? 64 : 42)),
              },
            ]}
          />
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {regions.map((r) => {
          const diseaseFactor = Math.min(100, Math.round(r.diseaseActivity * 1.6));
          const rainfallFactor = Math.min(100, Math.round(r.rainfall7d / 2));
          const humidityFactor = r.risk === "High" ? 82 : r.risk === "Medium" ? 64 : 42;

          return (
            <Link key={r.id} href={`/regions/${r.id}`} className="block transition-transform hover:-translate-y-0.5">
              <Card className="h-full">
                <CardHeader>
                  <div>
                    <h3 className="font-semibold text-foreground">{t(`regions.${r.id}.name`)}</h3>
                    <p className="text-xs text-foreground-muted">{t(`regions.${r.id}.district`)} · {t(`common.${zoneKeyMap[r.zone]}`)}</p>
                  </div>
                  <Badge variant={riskVariant(r.risk)}>{t(`common.${riskKeyMap[r.risk]}`)} {t("common.risk")}</Badge>
                </CardHeader>
                <CardBody className="space-y-3">
                  <FactorBar label={t("risk.diseaseActivity")} value={diseaseFactor} tone="danger" />
                  <FactorBar label={t("risk.rainfallStress")} value={rainfallFactor} tone="info" />
                  <FactorBar label={t("risk.humidityStress")} value={humidityFactor} tone="gold" />
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
