"use client";

import dynamic from "next/dynamic";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { regions } from "@/lib/mockData";

const PlantationMap = dynamic(() => import("@/components/map/PlantationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center text-sm text-foreground-muted">Loading map…</div>
  ),
});

export default function MapPage() {
  return (
    <div>
      <SectionHeader title="Interactive Plantation Map" subtitle="Estate locations, risk levels and disease hotspots" />
      <DemoDataBanner note="Coordinates are approximate placeholders for the estate divisions listed. Replace with surveyed plantation boundaries." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="h-[520px] overflow-hidden xl:col-span-2">
          <CardBody className="h-full p-2">
            <PlantationMap />
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-col gap-3">
            <h3 className="font-semibold text-foreground">Divisions</h3>
            {regions.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-xl bg-surface-muted p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{r.name}</p>
                  <p className="text-xs text-foreground-muted">{r.district} · {r.zone}</p>
                </div>
                <Badge variant={riskVariant(r.risk)}>{r.risk}</Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
