"use client";

import { FiActivity, FiTrendingUp, FiTrendingDown, FiAlertTriangle, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatCard } from "@/components/ui/StatCard";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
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
} from "@/lib/mockData";

export default function OverviewPage() {
  const totalProduction = productionTrend.reduce((a, b) => a + b, 0);
  const avgLoss = (yieldLossTrend.reduce((a, b) => a + b, 0) / yieldLossTrend.length).toFixed(1);
  const highRiskRegions = regions.filter((r) => r.risk === "High").length;

  return (
    <div>
      <SectionHeader
        title="Estate Overview"
        subtitle="Athukorala Tea Factory — Pitigala Sri Lanka · last 12 months"
      />

      <DemoDataBanner />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Production (YTD)"
          value={`${(totalProduction / 1000).toFixed(1)}t`}
          delta="+6.2% vs last year"
          trend="up"
          icon={FiActivity}
          tone="tea"
        />
        <StatCard
          label="Avg. Yield"
          value="1,795 kg/ha"
          delta="+3.1% vs last quarter"
          trend="up"
          icon={FiTrendingUp}
          tone="gold"
        />
        <StatCard
          label="Avg. Yield Loss"
          value={`${avgLoss}%`}
          delta="-0.8pt vs last quarter"
          trend="down"
          icon={FiTrendingDown}
          tone="info"
        />
        <StatCard
          label="High-Risk Regions"
          value={`${highRiskRegions} of ${regions.length}`}
          delta="Neluwa Estate flagged"
          trend="flat"
          icon={FiAlertTriangle}
          tone="danger"
        />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Production Trend</h3>
              <p className="text-sm text-foreground-muted">Monthly production (kg)</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: "Production (kg)", data: productionTrend, hue: "blue", fill: true }]} height={220} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Yield Trend</h3>
              <p className="text-sm text-foreground-muted">Monthly yield (kg/ha)</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: "Yield (kg/ha)", data: yieldTrend, hue: "aqua", fill: true }]} height={220} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Disease Distribution</h3>
              <p className="text-sm text-foreground-muted">Detections by class</p>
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
              <h3 className="font-semibold text-foreground">Yield Loss Trend</h3>
              <p className="text-sm text-foreground-muted">Estimated production loss (%)</p>
            </div>
          </CardHeader>
          <CardBody>
            <TrendLineChart labels={months} series={[{ label: "Yield Loss (%)", data: yieldLossTrend, hue: "red", fill: true }]} unit="%" height={200} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Recent Alerts</h3>
              <p className="text-sm text-foreground-muted">Latest 4 notifications</p>
            </div>
            <Link href="/notifications" className="text-xs font-semibold text-tea-600 hover:underline">
              View all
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
                  <p className="truncate text-sm font-medium text-foreground">{n.title}</p>
                  <p className="text-xs text-foreground-muted">{n.time}</p>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <div>
            <h3 className="font-semibold text-foreground">Regional Risk Snapshot</h3>
            <p className="text-sm text-foreground-muted">Disease + weather risk across estate divisions</p>
          </div>
          <Link href="/risk-assessment" className="flex items-center gap-1 text-xs font-semibold text-tea-600 hover:underline">
            Full assessment <FiArrowRight size={12} />
          </Link>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                  <th className="pb-2 font-semibold">Region</th>
                  <th className="pb-2 font-semibold">Zone</th>
                  <th className="pb-2 font-semibold">Disease Activity</th>
                  <th className="pb-2 font-semibold">7d Rainfall</th>
                  <th className="pb-2 font-semibold">Risk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {regions.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 font-medium text-foreground">{r.name}</td>
                    <td className="py-2.5 text-foreground-muted">{r.zone}</td>
                    <td className="py-2.5 text-foreground-muted">{r.diseaseActivity} cases</td>
                    <td className="py-2.5 text-foreground-muted">{r.rainfall7d} mm</td>
                    <td className="py-2.5">
                      <Badge variant={riskVariant(r.risk)}>{r.risk}</Badge>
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
