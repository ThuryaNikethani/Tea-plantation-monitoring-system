export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const productionTrend = [18200, 17400, 19100, 20300, 21800, 23100, 24500, 23800, 22100, 20900, 19600, 18800];
export const yieldTrend = [1620, 1580, 1710, 1790, 1860, 1920, 1980, 1940, 1860, 1790, 1700, 1650];
export const yieldLossTrend = [4.2, 5.1, 3.8, 6.4, 8.1, 5.9, 4.4, 5.2, 7.6, 6.1, 4.9, 5.5];
export const previousYearYieldTrend = [1510, 1470, 1580, 1650, 1710, 1760, 1810, 1780, 1710, 1650, 1580, 1540];

export const varietyYield: { variety: string; avgYieldKgPerHa: number }[] = [
  { variety: "TRI 2025", avgYieldKgPerHa: 1780 },
  { variety: "TRI 2043", avgYieldKgPerHa: 1650 },
  { variety: "TRI 3055", avgYieldKgPerHa: 1820 },
  { variety: "DT1", avgYieldKgPerHa: 1590 },
  { variety: "DN", avgYieldKgPerHa: 1710 },
  { variety: "CH 13", avgYieldKgPerHa: 1540 },
];

export const diseaseClasses = [
  { name: "Healthy", count: 412 },
  { name: "Red Leaf Spot", count: 96 },
  { name: "White Spot", count: 74 },
  { name: "Brown Blight", count: 58 },
  { name: "Algal Leaf", count: 51 },
  { name: "Bird Eye Spot", count: 43 },
  { name: "Anthracnose", count: 39 },
  { name: "Gray Light", count: 27 },
];

export const diseaseKeyMap: Record<string, string> = {
  Healthy: "healthy",
  "Red Leaf Spot": "redLeafSpot",
  "White Spot": "whiteSpot",
  "Brown Blight": "brownBlight",
  "Algal Leaf": "algalLeaf",
  "Bird Eye Spot": "birdEyeSpot",
  Anthracnose: "anthracnose",
  "Gray Light": "grayLight",
};

export const weatherWeekly = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  tempMax: [29.4, 30.1, 28.7, 27.9, 29.2, 30.5, 31.0],
  tempMin: [22.1, 22.6, 21.8, 21.4, 22.0, 22.8, 23.1],
  rainfall: [12, 0, 34, 58, 6, 0, 2],
  humidity: [78, 74, 82, 88, 76, 70, 68],
};

export interface Region {
  id: string;
  name: string;
  district: string;
  zone: "Low-grown" | "Mid-grown" | "High-grown";
  lat: number;
  lng: number;
  risk: "Low" | "Medium" | "High";
  diseaseActivity: number;
  rainfall7d: number;
}

export const regions: Region[] = [
  { id: "pitigala", name: "Pitigala Sri Lanka Estate", district: "Galle", zone: "Low-grown", lat: 6.2265, lng: 80.3320, risk: "Medium", diseaseActivity: 34, rainfall7d: 112 },
  { id: "elpitiya", name: "Elpitiya Division", district: "Galle", zone: "Low-grown", lat: 6.2870, lng: 80.1660, risk: "Low", diseaseActivity: 18, rainfall7d: 74 },
  { id: "neluwa", name: "Neluwa Estate", district: "Galle", zone: "Mid-grown", lat: 6.3230, lng: 80.4560, risk: "High", diseaseActivity: 52, rainfall7d: 168 },
  { id: "deniyaya", name: "Deniyaya Estate", district: "Matara", zone: "Mid-grown", lat: 6.3400, lng: 80.5470, risk: "Medium", diseaseActivity: 29, rainfall7d: 96 },
  { id: "ratnapura", name: "Ratnapura Estate", district: "Ratnapura", zone: "Low-grown", lat: 6.6828, lng: 80.4012, risk: "Low", diseaseActivity: 15, rainfall7d: 61 },
  { id: "nuwaraeliya", name: "Nuwara Eliya Estate", district: "Nuwara Eliya", zone: "High-grown", lat: 6.9497, lng: 80.7891, risk: "Medium", diseaseActivity: 22, rainfall7d: 88 },
];

export const zoneKeyMap: Record<Region["zone"], string> = {
  "Low-grown": "zoneLow",
  "Mid-grown": "zoneMid",
  "High-grown": "zoneHigh",
};

export const riskKeyMap: Record<Region["risk"], string> = {
  Low: "low",
  Medium: "medium",
  High: "high",
};

export interface AppNotification {
  id: string;
  type: "disease" | "weather" | "fertilizer" | "harvest";
  title: string;
  message: string;
  hoursAgo: number;
  severity: "info" | "warning" | "danger";
}

export const notifications: AppNotification[] = [
  { id: "n1", type: "disease", title: "High disease risk — Neluwa Estate", message: "Red Leaf Spot activity up 18% this week amid sustained humidity above 85%.", hoursAgo: 2, severity: "danger" },
  { id: "n2", type: "weather", title: "Heavy rainfall alert", message: "112mm rainfall expected over the next 48 hours across Galle low-grown blocks.", hoursAgo: 5, severity: "warning" },
  { id: "n3", type: "fertilizer", title: "Fertilizer application due", message: "Block C2 (Pitigala Sri Lanka) is due for its scheduled NPK top-dressing.", hoursAgo: 24, severity: "info" },
  { id: "n4", type: "harvest", title: "Optimal harvest window", message: "Weather and shoot maturity indicate an ideal plucking window in the next 3 days.", hoursAgo: 24, severity: "info" },
  { id: "n5", type: "disease", title: "Anthracnose detected", message: "Field scan flagged 4 new Anthracnose cases in Block A1.", hoursAgo: 48, severity: "warning" },
];

export const reportTypes = [
  { id: "disease", title: "Disease Analysis Report", description: "Detection results, severity trends and affected blocks." },
  { id: "yield", title: "Yield & Production Report", description: "Predicted vs actual yield, monthly production summary." },
  { id: "yield-loss", title: "Yield Loss Report", description: "Estimated loss percentage and financial impact." },
  { id: "weather", title: "Weather Summary Report", description: "Temperature, rainfall, humidity and wind trends." },
  { id: "fertilizer", title: "Fertilizer Recommendation Report", description: "Application plan by block, soil condition and variety." },
  { id: "treatment", title: "Treatment & Management Report", description: "Recommended treatment, prevention and recovery guidance." },
  { id: "risk", title: "Risk Assessment Report", description: "Regional risk levels and contributing factors." },
  { id: "plantation", title: "Plantation Summary Report", description: "Full estate overview across all modules." },
];

export const treatmentGuide = [
  {
    disease: "Red Leaf Spot",
    symptoms: "Reddish-brown circular spots with a yellow halo, mainly on mature leaves.",
    treatment: "Remove and destroy heavily infected leaves; apply recommended fungicide if spread exceeds 15% of a block.",
    prevention: "Balanced fertilization (avoid nitrogen excess) and timely pruning to reduce leaf wetness duration.",
    recovery: "Monitor weekly; resume standard fertilizer schedule once new flush is clean.",
  },
  {
    disease: "Anthracnose",
    symptoms: "Dark, sunken lesions on stems and leaves, often following wounds or pest damage.",
    treatment: "Prune affected shoots, apply protective fungicide spray after pruning.",
    prevention: "Manage pest damage promptly (wounds are entry points) and avoid working fields during wet conditions.",
    recovery: "Re-inspect pruned areas after 2 weeks; resume harvesting once callus formation is normal.",
  },
  {
    disease: "Gray Light",
    symptoms: "Grayish lesions with concentric rings on mature leaves, leading to premature leaf fall.",
    treatment: "Fungicide application combined with removal of fallen infected leaf litter.",
    prevention: "Maintain shade regulation and avoid over-crowding of bushes.",
    recovery: "Track defoliation rate; return to standard plucking once leaf retention stabilizes.",
  },
  {
    disease: "Algal Leaf",
    symptoms: "Raised, velvety orange-to-greenish circular spots on mature leaves caused by parasitic algae.",
    treatment: "Apply a copper-based fungicide/algicide spray to affected bushes; remove heavily infested leaves.",
    prevention: "Prune to improve light penetration and airflow; avoid excess shade and waterlogged soil.",
    recovery: "New flush typically clears within a few weeks once shade and moisture levels are corrected.",
  },
  {
    disease: "Bird Eye Spot",
    symptoms: "Small circular spots with a grey centre and brown margin, resembling a bird's eye, mainly on mature leaves.",
    treatment: "Apply copper oxychloride or similar fungicide; remove and destroy fallen infected leaves.",
    prevention: "Maintain balanced nitrogen levels and adequate bush spacing to reduce leaf wetness duration.",
    recovery: "Monitor for 2-3 flush cycles; resume normal plucking once spot incidence drops below 5%.",
  },
  {
    disease: "Brown Blight",
    symptoms: "Large brown, irregular blotches starting at the leaf tip or margin, often following pest or weather damage.",
    treatment: "Prune out affected shoots and apply a protective fungicide immediately after pruning.",
    prevention: "Avoid mechanical damage during plucking and manage pest pressure promptly, as wounds are common entry points.",
    recovery: "Monitor new growth for 2 weeks; return to full harvesting once shoots show no fresh lesions.",
  },
  {
    disease: "White Spot",
    symptoms: "Small white to pale-grey spots with a dark brown margin, mostly on young and semi-mature leaves.",
    treatment: "Apply a targeted fungicide spray on affected blocks; avoid over-plucking to reduce stress on the flush.",
    prevention: "Ensure balanced fertilization and avoid prolonged leaf wetness from overhead irrigation.",
    recovery: "Typically resolves within 1-2 flush cycles; resume standard plucking schedule after inspection.",
  },
];

export const teaVarieties = ["TRI 2025", "TRI 2043", "TRI 3055", "DT1", "DN", "CH 13"];
export const soilTypes = ["Reddish Brown Latosolic", "Red Yellow Podzolic", "Immature Brown Loam"];
export const growthStages = ["Nursery", "Young (1-3 yrs)", "Immature (3-5 yrs)", "Mature", "Old/Rejuvenation"];

export const soilTypeKeyMap: Record<string, string> = {
  "Reddish Brown Latosolic": "reddishBrownLatosolic",
  "Red Yellow Podzolic": "redYellowPodzolic",
  "Immature Brown Loam": "immatureBrownLoam",
};

export const growthStageKeyMap: Record<string, string> = {
  Nursery: "nursery",
  "Young (1-3 yrs)": "young",
  "Immature (3-5 yrs)": "immature",
  Mature: "mature",
  "Old/Rejuvenation": "oldRejuvenation",
};

export const harvestUpcoming = [
  { key: "a1", status: "Optimal" as const },
  { key: "c2", status: "Optimal" as const },
  { key: "elpitiya", status: "Delay Advised" as const },
  { key: "neluwa", status: "Not Recommended" as const },
];
