"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiUploadCloud, FiImage, FiLoader, FiCheckCircle, FiAlertCircle, FiDroplet, FiCamera } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { usePageTitle } from "@/lib/usePageTitle";

interface NutrientResult {
  chlorosisLevel: "none" | "mild" | "moderate" | "severe";
  yellowRatio: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const levelKeyMap = {
  none: "levelNone",
  mild: "levelMild",
  moderate: "levelModerate",
  severe: "levelSevere",
} as const;

const levelBadgeVariant = {
  none: "success",
  mild: "warning",
  moderate: "warning",
  severe: "danger",
} as const;

const levelBarColor = {
  none: "bg-success",
  mild: "bg-warning",
  moderate: "bg-warning",
  severe: "bg-danger",
} as const;

export default function NutrientAnalysisPage() {
  const { t } = useTranslation();
  usePageTitle(t("nutrient.title"));
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<NutrientResult | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        toast.error(t("disease.pleaseUploadImage"));
        return;
      }
      setPreview(URL.createObjectURL(file));
      setFileName(file.name);
      setSelectedFile(file);
      setResult(null);
    },
    [t]
  );

  async function handleAnalyze() {
    if (!selectedFile) return;
    setLoading(true);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const res = await fetch(`${API_URL}/nutrient-analysis`, { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("disease.predictionFailed"));

      setResult({ chlorosisLevel: data.chlorosisLevel, yellowRatio: data.yellowRatio });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("disease.couldNotReach"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <SectionHeader title={t("nutrient.title")} subtitle={t("nutrient.subtitle")} />
      <DemoDataBanner note={t("nutrient.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("nutrient.uploadTitle")}</h3>
          </CardHeader>
          <CardBody>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => inputRef.current?.click()}
              className={`flex min-h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                dragOver ? "border-tea-500 bg-tea-50" : "border-border bg-surface-muted hover:bg-tea-50/60"
              }`}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt={t("disease.leafPreviewAlt")} className="max-h-56 rounded-lg object-contain" />
              ) : (
                <>
                  <FiUploadCloud size={32} className="text-tea-500" />
                  <p className="text-sm font-medium text-foreground">{t("disease.dragDrop")}</p>
                  <p className="text-xs text-foreground-muted">{t("disease.browseHint")}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      cameraInputRef.current?.click();
                    }}
                    className="mt-1 flex items-center gap-1.5 rounded-lg bg-tea-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-tea-700"
                  >
                    <FiCamera size={13} /> {t("disease.takePhoto")}
                  </button>
                </>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </div>

            {fileName && (
              <div className="mt-3 flex items-center justify-between rounded-lg bg-surface-muted px-3 py-2 text-xs text-foreground-muted">
                <span className="flex items-center gap-1.5 truncate">
                  <FiImage size={13} /> {fileName}
                </span>
                <button
                  className="font-semibold text-tea-600 hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreview(null);
                    setFileName(null);
                    setSelectedFile(null);
                    setResult(null);
                  }}
                >
                  {t("disease.remove")}
                </button>
              </div>
            )}

            <Button className="mt-4 w-full" disabled={!preview || loading} onClick={handleAnalyze}>
              {loading ? (
                <>
                  <FiLoader className="animate-spin" size={16} /> {t("nutrient.analyzing")}
                </>
              ) : (
                t("nutrient.analyzeButton")
              )}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("nutrient.resultTitle")}</h3>
          </CardHeader>
          <CardBody>
            {!result && !loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiDroplet size={28} />
                <p className="text-sm">{t("nutrient.emptyResult")}</p>
              </div>
            )}
            {loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-foreground-muted">
                <FiLoader className="animate-spin text-tea-500" size={28} />
                <p className="text-sm">{t("nutrient.runningAnalysis")}</p>
              </div>
            )}
            {result && !loading && (
              <div>
                <div className="flex items-center gap-3">
                  {result.chlorosisLevel === "none" ? (
                    <FiCheckCircle className="text-success" size={28} />
                  ) : (
                    <FiAlertCircle className="text-danger" size={28} />
                  )}
                  <div>
                    <p className="text-lg font-bold text-foreground">{t("nutrient.chlorosisLevel")}</p>
                    <p className="text-xs text-foreground-muted">
                      {t("nutrient.yellowRatio")}: {result.yellowRatio.toFixed(1)}%
                    </p>
                  </div>
                  <Badge variant={levelBadgeVariant[result.chlorosisLevel]} className="ml-auto">
                    {t(`nutrient.${levelKeyMap[result.chlorosisLevel]}`)}
                  </Badge>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${levelBarColor[result.chlorosisLevel]}`}
                    style={{ width: `${Math.min(100, result.yellowRatio)}%` }}
                  />
                </div>

                <div className="mt-5 space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-foreground">{t("nutrient.likelyCause")}</p>
                    <p className="text-foreground-muted">{t(`nutrient.cause${capitalize(result.chlorosisLevel)}`)}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{t("nutrient.recoverySteps")}</p>
                    <p className="text-foreground-muted">{t(`nutrient.recovery${capitalize(result.chlorosisLevel)}`)}</p>
                  </div>
                  <div className="rounded-xl bg-surface-muted p-3">
                    <p className="font-semibold text-foreground">{t("nutrient.otherPossibleCauses")}</p>
                    <p className="mt-1 text-xs text-foreground-muted">{t("nutrient.otherCausesNote")}</p>
                  </div>
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
