"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { regions, riskKeyMap, zoneKeyMap } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

const PlantationMap = dynamic(() => import("@/components/map/PlantationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-foreground-muted">Loading map…</div>
  ),
});

export default function MapPage() {
  const { t } = useTranslation();
  usePageTitle(t("map.title"));
  return (
    <div>
      <SectionHeader title={t("map.title")} subtitle={t("map.subtitle")} />
      <DemoDataBanner note={t("map.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="h-[520px] overflow-hidden xl:col-span-2">
          <CardBody className="h-full p-2">
            <PlantationMap />
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-col gap-3">
            <h3 className="font-semibold text-foreground">{t("map.divisions")}</h3>
            {regions.map((r) => (
              <Link
                key={r.id}
                href={`/regions/${r.id}`}
                className="flex items-center justify-between rounded-xl bg-surface-muted p-3 transition-colors hover:bg-tea-50"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{t(`regions.${r.id}.name`)}</p>
                  <p className="text-xs text-foreground-muted">{t(`regions.${r.id}.district`)} · {t(`common.${zoneKeyMap[r.zone]}`)}</p>
                </div>
                <Badge variant={riskVariant(r.risk)}>{t(`common.${riskKeyMap[r.risk]}`)}</Badge>
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
