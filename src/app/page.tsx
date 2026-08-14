"use client";

import { useTranslation } from "react-i18next";
import { FiActivity, FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiArrowRight, FiDownload } from "react-icons/fi";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { DiseaseDoughnutChart } from "@/components/charts/DiseaseDoughnutChart";
import {
  months,
  productionTrend,
  yieldTrend,
  yieldLossTrend,
  diseaseClasses,
  regions,
  notifications,
  zoneKeyMap,
  riskKeyMap,
} from "@/lib/mockData";
import { formatTimeAgo } from "@/lib/formatTimeAgo";
import { downloadCsv } from "@/lib/exportCsv";
import { usePageTitle } from "@/lib/usePageTitle";

export default function OverviewPage() {
  const { t } = useTranslation();
  usePageTitle(t("overview.title"));
  const totalProduction = productionTrend.reduce((a, b) => a + b, 0);
  const avgLoss = (yieldLossTrend.reduce((a, b) => a + b, 0) / yieldLossTrend.length).toFixed(1);
  const highRiskRegions = regions.filter((r) => r.risk === "High").length;

  return (
    <div>
      <SectionHeader title={t("overview.title")} subtitle={t("overview.subtitle")} />

      <DemoDataBanner />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label={t("overview.totalProduction")}
          value={`${(totalProduction / 1000).toFixed(1)}t`}
          delta={t("overview.totalProductionDelta")}
          trend="up"
          icon={FiActivity}
          tone="tea"
        />
        <StatCard
          label={t("overview.avgYield")}
          value="1,795 kg/ha"
          delta={t("overview.avgYieldDelta")}
          trend="up"
          icon={FiTrendingUp}
          tone="gold"
        />
        <StatCard
          label={t("overview.avgYieldLoss")}
          value={`${avgLoss}%`}
          delta={t("overview.avgYieldLossDelta")}
          trend="down"
          icon={FiTrendingDown}
          tone="info"
        />
        <StatCard
          label={t("overview.highRiskRegions")}
          value={t("common.xOfY", { count: highRiskRegions, total: regions.length })}
          delta={t("overview.highRiskRegionsDelta")}
          trend="flat"
          icon={FiAlertTriangle}
          tone="danger"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("overview.productionTrendTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("overview.productionTrendSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: t("overview.productionSeriesLabel"), data: productionTrend, hue: "blue", fill: true }]} height={220} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("overview.yieldTrendTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("overview.yieldTrendSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: t("overview.yieldSeriesLabel"), data: yieldTrend, hue: "aqua", fill: true }]} height={220} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("overview.diseaseDistributionTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("overview.diseaseDistributionSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <DiseaseDoughnutChart classes={diseaseClasses} height={220} />
          </CardBody>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("overview.yieldLossTrendTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("overview.yieldLossTrendSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: t("overview.yieldLossSeriesLabel"), data: yieldLossTrend, hue: "red", fill: true }]} unit="%" height={200} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("overview.recentAlertsTitle")}</h3>
              <p className="text-sm text-foreground-muted">{t("overview.recentAlertsSubtitle")}</p>
            </div>
            <Link href="/notifications" className="text-xs font-semibold text-tea-600 hover:underline">
              {t("overview.viewAll")}
            </Link>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            {notifications.slice(0, 4).map((n) => (
              <div key={n.id} className="flex items-start gap-3 rounded-xl bg-surface-muted p-3">
                <span
                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                    n.severity === "danger" ? "bg-danger" : n.severity === "warning" ? "bg-warning" : "bg-info"
                  }`}
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{t(`notificationsData.${n.id}.title`)}</p>
                  <p className="text-xs text-foreground-muted">{formatTimeAgo(n.hoursAgo, t)}</p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <div>
            <h3 className="font-semibold text-foreground">{t("overview.regionalRiskTitle")}</h3>
            <p className="text-sm text-foreground-muted">{t("overview.regionalRiskSubtitle")}</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                downloadCsv(
                  "regional_risk_summary.csv",
                  [
                    t("overview.tableRegion"),
                    t("overview.tableZone"),
                    t("overview.tableDiseaseActivity"),
                    t("overview.tableRainfall"),
                    t("overview.tableRisk"),
                  ],
                  regions.map((r) => [
                    t(`regions.${r.id}.name`),
                    t(`common.${zoneKeyMap[r.zone]}`),
                    `${r.diseaseActivity} ${t("common.cases")}`,
                    `${r.rainfall7d} mm`,
                    t(`common.${riskKeyMap[r.risk]}`),
                  ])
                )
              }
            >
              <FiDownload size={13} /> {t("common.exportCsv")}
            </Button>
            <Link href="/risk-assessment" className="flex items-center gap-1 text-xs font-semibold text-tea-600 hover:underline">
              {t("overview.fullAssessment")} <FiArrowRight size={12} />
            </Link>
          </div>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                  <th className="pb-2 font-semibold">{t("overview.tableRegion")}</th>
                  <th className="pb-2 font-semibold">{t("overview.tableZone")}</th>
                  <th className="pb-2 font-semibold">{t("overview.tableDiseaseActivity")}</th>
                  <th className="pb-2 font-semibold">{t("overview.tableRainfall")}</th>
                  <th className="pb-2 font-semibold">{t("overview.tableRisk")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {regions.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 font-medium text-foreground">{t(`regions.${r.id}.name`)}</td>
                    <td className="py-2.5 text-foreground-muted">{t(`common.${zoneKeyMap[r.zone]}`)}</td>
                    <td className="py-2.5 text-foreground-muted">{r.diseaseActivity} {t("common.cases")}</td>
                    <td className="py-2.5 text-foreground-muted">{r.rainfall7d} mm</td>
                    <td className="py-2.5">
                      <Badge variant={riskVariant(r.risk)}>{t(`common.${riskKeyMap[r.risk]}`)}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
