"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { regions } from "@/lib/mockData";

function factorBar(label: string, value: number, tone: "danger" | "info" | "gold") {
  const barColor = tone === "danger" ? "bg-danger" : tone === "info" ? "bg-info" : "bg-gold-500";
  return (
    <div key={label}>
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
  return (
    <div>
      <SectionHeader title="Location-Based Risk Assessment" subtitle="Disease and weather risk across tea-growing divisions" />
      <DemoDataBanner note="Risk levels are computed from placeholder factor weights — replace with the trained risk model once historical incidence data is available." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {regions.map((r) => {
          const diseaseFactor = Math.min(100, Math.round(r.diseaseActivity * 1.6));
          const rainfallFactor = Math.min(100, Math.round(r.rainfall7d / 2));
          const humidityFactor = r.risk === "High" ? 82 : r.risk === "Medium" ? 64 : 42;

          return (
            <Card key={r.id}>
              <CardHeader>
                <div>
                  <h3 className="font-semibold text-foreground">{r.name}</h3>
                  <p className="text-xs text-foreground-muted">{r.district} · {r.zone}</p>
                </div>
                <Badge variant={riskVariant(r.risk)}>{r.risk} Risk</Badge>
              </CardHeader>
              <CardBody className="space-y-3">
                {factorBar("Disease Activity", diseaseFactor, "danger")}
                {factorBar("Rainfall Stress", rainfallFactor, "info")}
                {factorBar("Humidity Stress", humidityFactor, "gold")}
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
