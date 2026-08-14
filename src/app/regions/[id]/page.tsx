"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiArrowLeft, FiActivity, FiCloudRain, FiTrendingUp, FiCamera, FiDroplet } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { regions, months, riskKeyMap, zoneKeyMap } from "@/lib/mockData";
import { getRegionHistory } from "@/lib/regionHistory";
import { usePageTitle } from "@/lib/usePageTitle";

function StatTile({ icon: Icon, label, value }: { icon: typeof FiActivity; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border p-3">
      <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground-muted">
        <Icon size={13} /> {label}
      </p>
      <p className="mt-1 text-lg font-bold text-foreground">{value}</p>
    </div>
  );
}

export default function RegionDetailPage() {
  const { t } = useTranslation();
  const params = useParams<{ id: string }>();
  const region = regions.find((r) => r.id === params.id);
  const history = region ? getRegionHistory(region.id) : null;
  usePageTitle(region ? t(`regions.${region.id}.name`) : t("regionDetail.notFoundTitle"));

  if (!region || !history) {
    return (
      <div>
        <SectionHeader
          title={t("regionDetail.notFoundTitle")}
          action={
            <Link href="/map" className="flex items-center gap-1.5 text-xs font-semibold text-tea-600 hover:underline">
              <FiArrowLeft size={13} /> {t("regionDetail.backToMap")}
            </Link>
          }
        />
        <Card>
          <CardBody>
            <p className="text-sm text-foreground-muted">{t("regionDetail.notFoundBody")}</p>
          </CardBody>
        </Card>
      </div>
    );
  }

  const latestYield = history.yieldKgPerHa[history.yieldKgPerHa.length - 1];

  return (
    <div>
      <SectionHeader
        title={t(`regions.${region.id}.name`)}
        subtitle={`${t(`regions.${region.id}.district`)} · ${t(`common.${zoneKeyMap[region.zone]}`)} · ${t("regionDetail.divisionOverview")}`}
        action={
          <Link href="/map" className="flex items-center gap-1.5 text-xs font-semibold text-tea-600 hover:underline">
            <FiArrowLeft size={13} /> {t("regionDetail.backToMap")}
          </Link>
        }
      />
      <DemoDataBanner />

      <Card className="mb-4">
        <CardHeader>
          <div className="flex w-full items-center justify-between">
            <h3 className="font-semibold text-foreground">{t("regionDetail.currentSnapshot")}</h3>
            <Badge variant={riskVariant(region.risk)}>
              {t(`common.${riskKeyMap[region.risk]}`)} {t("common.risk")}
            </Badge>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile icon={FiActivity} label={t("regionDetail.diseaseActivity")} value={`${region.diseaseActivity} ${t("common.cases")}`} />
            <StatTile icon={FiCloudRain} label={t("regionDetail.rainfall7d")} value={`${region.rainfall7d}mm`} />
            <StatTile icon={FiTrendingUp} label={t("regionDetail.estYield")} value={`${latestYield} kg/ha`} />
            <StatTile icon={FiActivity} label={t("regionDetail.riskLevel")} value={t(`common.${riskKeyMap[region.risk]}`)} />
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("regionDetail.diseaseActivityTrend")}</h3>
          </CardHeader>
          <CardBody>
            <TrendLineChart
              labels={months}
              series={[{ label: t("regionDetail.diseaseActivity"), data: history.diseaseActivity, hue: "red", fill: true }]}
              unit={` ${t("common.cases")}`}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("regionDetail.yieldTrend")}</h3>
          </CardHeader>
          <CardBody>
            <TrendLineChart
              labels={months}
              series={[{ label: t("regionDetail.estYield"), data: history.yieldKgPerHa, hue: "green", fill: true }]}
              unit=" kg/ha"
            />
          </CardBody>
        </Card>
      </div>

      <Card className="mt-4">
        <CardBody className="flex flex-wrap gap-3">
          <Link href="/disease-detection">
            <Button className="w-fit">
              <FiCamera size={16} /> {t("regionDetail.runScan")}
            </Button>
          </Link>
          <Link href="/fertilizer">
            <Button variant="secondary" className="w-fit">
              <FiDroplet size={16} /> {t("regionDetail.viewFertilizerPlan")}
            </Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}
