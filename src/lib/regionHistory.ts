import { regions } from "./mockData";

function seededWave(seed: number, index: number, amplitude: number) {
  return Math.sin(seed * 0.7 + index * 1.3) * amplitude;
}

export interface RegionHistory {
  diseaseActivity: number[];
  yieldKgPerHa: number[];
}

export function getRegionHistory(regionId: string): RegionHistory | null {
  const region = regions.find((r) => r.id === regionId);
  if (!region) return null;

  const seed = regionId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const baseYield = region.zone === "High-grown" ? 1450 : region.zone === "Mid-grown" ? 1650 : 1850;

  const diseaseActivity = Array.from({ length: 12 }, (_, i) =>
    Math.max(4, Math.round(region.diseaseActivity + seededWave(seed, i, 10)))
  );
  const yieldKgPerHa = Array.from({ length: 12 }, (_, i) =>
    Math.round(baseYield + seededWave(seed + 3, i, 120))
  );

  return { diseaseActivity, yieldKgPerHa };
}
