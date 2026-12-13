// In-browser leaf analysis: the same logic the Flask backend (backend/app.py) ran,
// moved client-side so the whole app can be hosted as a static Vercel site.
// The two MobileNetV2 models are converted to TensorFlow.js graph models and
// served from /public/models. TensorFlow.js is imported lazily so it only loads
// on the pages that analyse images.

import type { GraphModel } from "@tensorflow/tfjs";

export const CLASS_NAMES = [
  "Algal Leaf",
  "Anthracnose",
  "Bird Eye Spot",
  "Brown Blight",
  "Gray Light",
  "Healthy",
  "Red Leaf Spot",
  "White Spot",
] as const;

const IMG_SIZE = 224;
const LEAF_SCORE_THRESHOLD = 0.5;
const DISEASE_MODEL_URL = "/models/disease/model.json";
const LEAF_DETECTOR_URL = "/models/leaf-detector/model.json";

export type Severity = "Low" | "Medium" | "High";

export type PredictResult =
  | { isLeaf: false }
  | {
      isLeaf: true;
      disease: string;
      confidence: number;
      isHealthy: boolean;
      severity: Severity;
      probabilities: Record<string, number>;
    };

export interface NutrientResult {
  chlorosisLevel: "none" | "mild" | "moderate" | "severe";
  yellowRatio: number;
}

type Tf = typeof import("@tensorflow/tfjs");

let modelsPromise: Promise<{ tf: Tf; disease: GraphModel; leaf: GraphModel }> | null = null;

function loadModels() {
  if (!modelsPromise) {
    modelsPromise = (async () => {
      const tf = await import("@tensorflow/tfjs");
      await tf.ready();
      // Some phones' WebGL only computes in float16, which shifts the model's
      // probabilities. Fall back to the (slower, exact) CPU backend there.
      if (tf.getBackend() === "webgl" && !tf.env().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")) {
        await tf.setBackend("cpu");
      }
      const [disease, leaf] = await Promise.all([
        tf.loadGraphModel(DISEASE_MODEL_URL),
        tf.loadGraphModel(LEAF_DETECTOR_URL),
      ]);
      return { tf, disease, leaf };
    })().catch((err) => {
      modelsPromise = null; // allow a retry after e.g. a network error
      throw err;
    });
  }
  return modelsPromise;
}

/** Start downloading TensorFlow.js and the models before the user clicks Analyze. */
export function preloadLeafModels(): void {
  loadModels().catch(() => {});
}

// Larger photos are scaled down to this before resizing to 224x224, to keep
// memory and GPU texture sizes safe on phones.
const MAX_SOURCE_SIDE = 2048;

async function decodeImage(file: Blob): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file);
  } catch {
    throw new Error("Could not read image");
  }
}

/** Draw the image into a canvas of the given size (stretched, no crop). */
function drawToCanvas(bitmap: ImageBitmap, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  return canvas;
}

async function fileToCanvas(file: Blob, size: number): Promise<HTMLCanvasElement> {
  const bitmap = await decodeImage(file);
  try {
    return drawToCanvas(bitmap, size, size);
  } finally {
    bitmap.close();
  }
}

/** Near-full-resolution canvas; the model input is resized from this with TensorFlow. */
async function fileToSourceCanvas(file: Blob): Promise<HTMLCanvasElement> {
  const bitmap = await decodeImage(file);
  try {
    const scale = Math.min(1, MAX_SOURCE_SIDE / Math.max(bitmap.width, bitmap.height));
    return drawToCanvas(bitmap, Math.round(bitmap.width * scale), Math.round(bitmap.height * scale));
  } finally {
    bitmap.close();
  }
}

function severityFromConfidence(confidence: number): Severity {
  if (confidence >= 85) return "High";
  if (confidence >= 65) return "Medium";
  return "Low";
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Leaf check + disease classification (was POST /predict). */
export async function predictDisease(file: Blob): Promise<PredictResult> {
  const [{ tf, disease, leaf }, canvas] = await Promise.all([loadModels(), fileToSourceCanvas(file)]);

  // Resize exactly as training did (tf.image.resize: bilinear, half-pixel centers).
  // Models expect raw 0-255 RGB; MobileNetV2 preprocessing is built into the graph.
  const batch = tf.tidy(() =>
    tf.image
      .resizeBilinear(tf.browser.fromPixels(canvas, 3).toFloat(), [IMG_SIZE, IMG_SIZE], false, true)
      .expandDims(0)
  );
  try {
    const leafOut = leaf.predict(batch) as import("@tensorflow/tfjs").Tensor;
    const leafScore = (await leafOut.data())[0];
    leafOut.dispose();
    if (leafScore < LEAF_SCORE_THRESHOLD) return { isLeaf: false };

    const out = disease.predict(batch) as import("@tensorflow/tfjs").Tensor;
    const probs = Array.from(await out.data());
    out.dispose();

    const idx = probs.indexOf(Math.max(...probs));
    const name = CLASS_NAMES[idx];
    const confidence = probs[idx] * 100;
    const isHealthy = name === "Healthy";
    return {
      isLeaf: true,
      disease: name,
      confidence: round1(confidence),
      isHealthy,
      severity: isHealthy ? "Low" : severityFromConfidence(confidence),
      probabilities: Object.fromEntries(CLASS_NAMES.map((c, i) => [c, round1(probs[i] * 100)])),
    };
  } finally {
    batch.dispose();
  }
}

/** HSV conversion matching matplotlib.colors.rgb_to_hsv (all channels 0-1). */
function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const s = max > 0 ? delta / max : 0;
  let h = 0;
  if (delta > 0) {
    if (max === r) h = (g - b) / delta;
    else if (max === g) h = 2 + (b - r) / delta;
    else h = 4 + (r - g) / delta;
    h = (h / 6) % 1;
    if (h < 0) h += 1;
  }
  return [h, s, max];
}

function chlorosisLevel(yellowRatio: number): NutrientResult["chlorosisLevel"] {
  if (yellowRatio < 0.12) return "none";
  if (yellowRatio < 0.35) return "mild";
  if (yellowRatio < 0.65) return "moderate";
  return "severe";
}

/** Colour-based chlorosis (yellowing) estimate (was POST /nutrient-analysis). */
export async function analyzeNutrients(file: Blob): Promise<NutrientResult> {
  const size = 256;
  const canvas = await fileToCanvas(file, size);
  const { data } = canvas.getContext("2d")!.getImageData(0, 0, size, size);

  let leafPixels = 0;
  let yellowPixels = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [h, s, v] = rgbToHsv(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    if (s > 0.15 && v > 0.15 && v < 0.98) {
      leafPixels++;
      if (h >= 0.09 && h <= 0.2) yellowPixels++;
    }
  }

  if (leafPixels < 500) throw new Error("Could not isolate a leaf area in this image");
  const ratio = yellowPixels / leafPixels;
  return { chlorosisLevel: chlorosisLevel(ratio), yellowRatio: round1(ratio * 100) };
}
