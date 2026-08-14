"use client";

import { useTranslation } from "react-i18next";
import { FiCheckCircle, FiCloud, FiActivity, FiScissors, FiDownload } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { regions, harvestUpcoming } from "@/lib/mockData";
import { downloadCsv } from "@/lib/exportCsv";
import { usePageTitle } from "@/lib/usePageTitle";

const statusVariant = {
  Optimal: "success",
  "Delay Advised": "warning",
  "Not Recommended": "danger",
} as const;

const statusKeyMap = {
  Optimal: "statusOptimal",
  "Delay Advised": "statusDelay",
  "Not Recommended": "statusNotRecommended",
} as const;

export default function HarvestPage() {
  const { t } = useTranslation();
  usePageTitle(t("harvest.title"));
  return (
    <div>
      <SectionHeader title={t("harvest.title")} subtitle={t("harvest.subtitle")} />
      <DemoDataBanner note={t("harvest.demoNote") ?? undefined} />

      <Card className="mb-4 border-tea-200 bg-tea-50">
        <CardBody className="flex flex-wrap items-center gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-tea-600 text-white">
            <FiScissors size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">{t("harvest.recommendedWindowTitle")}</p>
            <p className="text-xl font-bold text-tea-800">12 – 14 July 2026</p>
          </div>
          <div className="ml-auto grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FactorPill icon={FiCloud} label={t("harvest.weather")} value={t("harvest.weatherValue")} />
            <FactorPill icon={FiActivity} label={t("harvest.diseaseStatus")} value={t("harvest.diseaseStatusValue")} />
            <FactorPill icon={FiCheckCircle} label={t("harvest.shootMaturity")} value={t("harvest.shootMaturityValue")} />
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("harvest.upcomingRounds")}</h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                downloadCsv(
                  "upcoming_harvest_rounds.csv",
                  [t("harvest.tableBlock"), t("harvest.tableWindow"), t("harvest.tableStatus"), t("harvest.tableNote")],
                  harvestUpcoming.map((u) => [
                    t(`harvestUpcoming.${u.key}.block`),
                    u.key === "neluwa" ? t("harvest.onHold") : windowFor(u.key),
                    t(`harvest.${statusKeyMap[u.status]}`),
                    t(`harvestUpcoming.${u.key}.note`),
                  ])
                )
              }
            >
              <FiDownload size={13} /> {t("common.exportCsv")}
            </Button>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                    <th className="pb-2 font-semibold">{t("harvest.tableBlock")}</th>
                    <th className="pb-2 font-semibold">{t("harvest.tableWindow")}</th>
                    <th className="pb-2 font-semibold">{t("harvest.tableStatus")}</th>
                    <th className="pb-2 font-semibold">{t("harvest.tableNote")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {harvestUpcoming.map((u) => (
                    <tr key={u.key}>
                      <td className="py-2.5 font-medium text-foreground">{t(`harvestUpcoming.${u.key}.block`)}</td>
                      <td className="py-2.5 text-foreground-muted">
                        {u.key === "neluwa" ? t("harvest.onHold") : windowFor(u.key)}
                      </td>
                      <td className="py-2.5">
                        <Badge variant={statusVariant[u.status]}>{t(`harvest.${statusKeyMap[u.status]}`)}</Badge>
                      </td>
                      <td className="py-2.5 text-foreground-muted">{t(`harvestUpcoming.${u.key}.note`)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("harvest.regionalSnapshot")}</h3>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            {regions.slice(0, 4).map((r) => (
              <div key={r.id} className="rounded-xl bg-surface-muted p-3">
                <p className="text-sm font-medium text-foreground">{t(`regions.${r.id}.name`)}</p>
                <p className="text-xs text-foreground-muted">
                  {r.risk === "High" ? t("harvest.treatBeforePlucking") : t("harvest.clearedForCycle")}
                </p>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function windowFor(key: string) {
  const windows: Record<string, string> = {
    a1: "12 – 14 Jul 2026",
    c2: "15 – 17 Jul 2026",
    elpitiya: "18 – 20 Jul 2026",
  };
  return windows[key] ?? "";
}

function FactorPill({ icon: Icon, label, value }: { icon: typeof FiCloud; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-surface px-3 py-2">
      <Icon className="text-tea-600" size={16} />
      <div>
        <p className="text-[11px] text-foreground-muted">{label}</p>
        <p className="text-xs font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}
