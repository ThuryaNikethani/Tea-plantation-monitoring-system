"use client";

import { FiCheckCircle, FiCloud, FiActivity, FiScissors } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { regions } from "@/lib/mockData";

const upcoming = [
  { block: "Pitigala Sri Lanka — Block A1", window: "12 – 14 Jul 2026", status: "Optimal" as const, note: "Shoot maturity ideal, dry spell forecast" },
  { block: "Pitigala Sri Lanka — Block C2", window: "15 – 17 Jul 2026", status: "Optimal" as const, note: "No active disease pressure" },
  { block: "Elpitiya Division", window: "18 – 20 Jul 2026", status: "Delay Advised" as const, note: "Heavy rainfall expected, wait 2 days" },
  { block: "Neluwa Estate", window: "On hold", status: "Not Recommended" as const, note: "High Red Leaf Spot activity — treat before plucking" },
];

const statusVariant = {
  Optimal: "success",
  "Delay Advised": "warning",
  "Not Recommended": "danger",
} as const;

export default function HarvestPage() {
  return (
    <div>
      <SectionHeader title="Harvest Time Prediction" subtitle="Best plucking window from weather, plantation condition and disease status" />
      <DemoDataBanner note="Recommendations are illustrative — to be driven by the trained harvest-timing model once field data is connected." />

      <Card className="mb-4 border-tea-200 bg-tea-50">
        <CardBody className="flex flex-wrap items-center gap-6">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-tea-600 text-white">
            <FiScissors size={24} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-tea-600">Recommended Window — Pitigala Sri Lanka Estate</p>
            <p className="text-xl font-bold text-tea-800">12 – 14 July 2026</p>
          </div>
          <div className="ml-auto grid grid-cols-1 gap-3 sm:grid-cols-3">
            <FactorPill icon={FiCloud} label="Weather" value="Dry, low rain risk" />
            <FactorPill icon={FiActivity} label="Disease Status" value="Low activity" />
            <FactorPill icon={FiCheckCircle} label="Shoot Maturity" value="Ideal (2-3 leaves + bud)" />
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <h3 className="font-semibold text-foreground">Upcoming Plucking Rounds</h3>
          </CardHeader>
          <CardBody>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                    <th className="pb-2 font-semibold">Block / Division</th>
                    <th className="pb-2 font-semibold">Window</th>
                    <th className="pb-2 font-semibold">Status</th>
                    <th className="pb-2 font-semibold">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {upcoming.map((u) => (
                    <tr key={u.block}>
                      <td className="py-2.5 font-medium text-foreground">{u.block}</td>
                      <td className="py-2.5 text-foreground-muted">{u.window}</td>
                      <td className="py-2.5">
                        <Badge variant={statusVariant[u.status]}>{u.status}</Badge>
                      </td>
                      <td className="py-2.5 text-foreground-muted">{u.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Regional Snapshot</h3>
          </CardHeader>
          <CardBody className="flex flex-col gap-3">
            {regions.slice(0, 4).map((r) => (
              <div key={r.id} className="rounded-xl bg-surface-muted p-3">
                <p className="text-sm font-medium text-foreground">{r.name}</p>
                <p className="text-xs text-foreground-muted">
                  {r.risk === "High" ? "Treat before plucking" : "Cleared for standard cycle"}
                </p>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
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
