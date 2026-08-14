"use client";

import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import {
  FiUploadCloud,
  FiImage,
  FiLoader,
  FiCheckCircle,
  FiAlertCircle,
  FiActivity,
  FiCamera,
  FiDownload,
  FiX,
  FiLayers,
  FiAlertTriangle,
} from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { treatmentGuide, diseaseKeyMap } from "@/lib/mockData";
import { downloadCsv } from "@/lib/exportCsv";
import { usePageTitle } from "@/lib/usePageTitle";

interface ScanResult {
  disease: string;
  confidence: number;
  severity: "Low" | "Medium" | "High";
  isHealthy: boolean;
}

interface BatchItem {
  id: string;
  file: File;
  preview: string;
  result?: ScanResult;
  failed?: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const LOW_CONFIDENCE_THRESHOLD = 60;

const severityKeyMap = { Low: "low", Medium: "medium", High: "high" } as const;

const history = [
  { id: "s1", block: "Block A1", disease: "Anthracnose", confidence: 89, severity: "Medium" as const, date: "2026-07-09" },
  { id: "s2", block: "Block C2", disease: "Healthy", confidence: 98, severity: "Low" as const, date: "2026-07-08" },
  { id: "s3", block: "Block B4", disease: "Red Leaf Spot", confidence: 92, severity: "High" as const, date: "2026-07-06" },
];

export default function DiseaseDetectionPage() {
  const { t } = useTranslation();
  usePageTitle(t("disease.title"));
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [notLeaf, setNotLeaf] = useState(false);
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
      setNotLeaf(false);
    },
    [t]
  );

  async function handleAnalyze() {
    if (!selectedFile) return;
    setLoading(true);
    setResult(null);
    setNotLeaf(false);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const res = await fetch(`${API_URL}/predict`, { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || t("disease.predictionFailed"));

      if (data.isLeaf === false) {
        setNotLeaf(true);
        toast.error(t("disease.notLeafToast"));
        return;
      }

      const scanResult: ScanResult = {
        disease: data.disease,
        confidence: data.confidence,
        severity: data.severity,
        isHealthy: data.isHealthy,
      };
      setResult(scanResult);
      const translatedDisease = t(`diseases.${diseaseKeyMap[scanResult.disease]}`);
      toast.success(scanResult.isHealthy ? t("disease.leafLooksHealthy") : `${translatedDisease} ${t("disease.detectedSuffix")}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("disease.couldNotReach"));
    } finally {
      setLoading(false);
    }
  }

  const guide = result ? treatmentGuide.find((g) => g.disease === result.disease) : undefined;
  const guideSlug = result ? diseaseKeyMap[result.disease] : undefined;
  const nitrogenLevel = result ? (result.isHealthy ? "adequate" : "low") : null;

  const [mode, setMode] = useState<"single" | "batch">("single");
  const [batchItems, setBatchItems] = useState<BatchItem[]>([]);
  const [batchLoading, setBatchLoading] = useState(false);
  const [batchProgress, setBatchProgress] = useState({ done: 0, total: 0 });
  const batchInputRef = useRef<HTMLInputElement>(null);

  const handleBatchFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const accepted = Array.from(files).filter((f) => f.type.startsWith("image/"));
      if (accepted.length === 0) {
        toast.error(t("disease.pleaseUploadImage"));
        return;
      }
      setBatchItems((prev) => [
        ...prev,
        ...accepted.map((file) => ({
          id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          preview: URL.createObjectURL(file),
        })),
      ]);
    },
    [t]
  );

  function removeBatchItem(id: string) {
    setBatchItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearBatch() {
    setBatchItems([]);
    setBatchProgress({ done: 0, total: 0 });
  }

  async function handleAnalyzeBatch() {
    if (batchItems.length === 0) return;
    setBatchLoading(true);
    setBatchProgress({ done: 0, total: batchItems.length });

    for (let i = 0; i < batchItems.length; i++) {
      const item = batchItems[i];
      try {
        const formData = new FormData();
        formData.append("file", item.file);
        const res = await fetch(`${API_URL}/predict`, { method: "POST", body: formData });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || t("disease.predictionFailed"));
        const scanResult: ScanResult = {
          disease: data.disease,
          confidence: data.confidence,
          severity: data.severity,
          isHealthy: data.isHealthy,
        };
        setBatchItems((prev) => prev.map((b) => (b.id === item.id ? { ...b, result: scanResult, failed: false } : b)));
      } catch {
        setBatchItems((prev) => prev.map((b) => (b.id === item.id ? { ...b, failed: true } : b)));
      }
      setBatchProgress({ done: i + 1, total: batchItems.length });
    }

    setBatchLoading(false);
    toast.success(t("disease.batchComplete"));
  }

  const batchCompleted = batchItems.filter((b) => b.result);
  const batchSummary = batchCompleted.reduce<Record<string, number>>((acc, b) => {
    const key = b.result!.disease;
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <SectionHeader title={t("disease.title")} subtitle={t("disease.subtitle")} />

      <div className="mb-4 inline-flex rounded-xl border border-border bg-surface-muted p-1">
        <button
          type="button"
          onClick={() => setMode("single")}
          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            mode === "single" ? "bg-tea-600 text-white" : "text-foreground-muted hover:text-foreground"
          }`}
        >
          <FiImage size={14} /> {t("disease.singleScan")}
        </button>
        <button
          type="button"
          onClick={() => setMode("batch")}
          className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors ${
            mode === "batch" ? "bg-tea-600 text-white" : "text-foreground-muted hover:text-foreground"
          }`}
        >
          <FiLayers size={14} /> {t("disease.batchScan")}
        </button>
      </div>

      {mode === "single" && (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("disease.uploadTitle")}</h3>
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
                  <FiLoader className="animate-spin" size={16} /> {t("disease.analyzing")}
                </>
              ) : (
                t("disease.analyzeButton")
              )}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("disease.resultTitle")}</h3>
          </CardHeader>
          <CardBody>
            {!result && !notLeaf && !loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiAlertCircle size={28} />
                <p className="text-sm">{t("disease.emptyResult")}</p>
              </div>
            )}
            {loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-foreground-muted">
                <FiLoader className="animate-spin text-tea-500" size={28} />
                <p className="text-sm">{t("disease.runningClassifier")}</p>
              </div>
            )}
            {notLeaf && !loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-3 text-center">
                <FiX className="text-foreground-muted" size={32} />
                <p className="text-lg font-bold text-foreground">{t("disease.notLeafTitle")}</p>
                <p className="max-w-xs text-sm text-foreground-muted">{t("disease.notLeafBody")}</p>
              </div>
            )}
            {result && !loading && (
              <div>
                <div className="flex items-center gap-3">
                  {result.isHealthy ? (
                    <FiCheckCircle className="text-success" size={28} />
                  ) : (
                    <FiAlertCircle className="text-danger" size={28} />
                  )}
                  <div>
                    <p className="text-lg font-bold text-foreground">{t(`diseases.${diseaseKeyMap[result.disease]}`)}</p>
                    <p className="text-xs text-foreground-muted">{t("disease.confidence")} {result.confidence.toFixed(1)}%</p>
                  </div>
                  <Badge variant={result.isHealthy ? "success" : riskVariant(result.severity)} className="ml-auto">
                    {result.isHealthy ? t("disease.healthyBadge") : `${t(`common.${severityKeyMap[result.severity]}`)} ${t("disease.severitySuffix")}`}
                  </Badge>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${result.isHealthy ? "bg-success" : "bg-tea-600"}`}
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>

                {result.confidence < LOW_CONFIDENCE_THRESHOLD && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-warning/30 bg-warning-bg px-4 py-3 text-sm text-warning">
                    <FiAlertTriangle className="mt-0.5 shrink-0" size={16} />
                    <p>{t("disease.lowConfidenceWarning")}</p>
                  </div>
                )}

                {nitrogenLevel && (
                  <div className="mt-5 rounded-xl bg-surface-muted p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-foreground-muted">
                        <FiActivity size={13} /> {t("disease.nitrogenLevel")}
                      </p>
                      <Badge variant={nitrogenLevel === "adequate" ? "success" : "warning"}>
                        {nitrogenLevel === "adequate" ? t("disease.nitrogenAdequate") : t("common.low")}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">{t("disease.nitrogenSolution")}</p>
                    <p className="text-sm text-foreground-muted">
                      {nitrogenLevel === "adequate" ? t("disease.nitrogenSolutionAdequate") : t("disease.nitrogenSolutionLow")}
                    </p>
                    <p className="mt-2 text-xs text-foreground-muted/70">{t("disease.nitrogenEstimateNote")}</p>
                  </div>
                )}

                {guide && guideSlug ? (
                  <div className="mt-5 space-y-3 text-sm">
                    <div>
                      <p className="font-semibold text-foreground">{t("disease.symptoms")}</p>
                      <p className="text-foreground-muted">{t(`treatmentGuide.${guideSlug}.symptoms`)}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{t("disease.recommendedTreatment")}</p>
                      <p className="text-foreground-muted">{t(`treatmentGuide.${guideSlug}.treatment`)}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{t("disease.prevention")}</p>
                      <p className="text-foreground-muted">{t(`treatmentGuide.${guideSlug}.prevention`)}</p>
                    </div>
                  </div>
                ) : (
                  result.isHealthy && (
                    <p className="mt-5 text-sm text-foreground-muted">{t("disease.noDiseaseDetected")}</p>
                  )
                )}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
      )}

      {mode === "batch" && (
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">{t("disease.batchUploadTitle")}</h3>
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
                handleBatchFiles(e.dataTransfer.files);
              }}
              onClick={() => batchInputRef.current?.click()}
              className={`flex min-h-40 cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                dragOver ? "border-tea-500 bg-tea-50" : "border-border bg-surface-muted hover:bg-tea-50/60"
              }`}
            >
              <FiUploadCloud size={32} className="text-tea-500" />
              <p className="text-sm font-medium text-foreground">{t("disease.batchUploadHint")}</p>
              <p className="text-xs text-foreground-muted">{t("disease.browseHint")}</p>
              <input
                ref={batchInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => handleBatchFiles(e.target.files)}
              />
            </div>

            {batchItems.length > 0 && (
              <>
                <div className="mt-3 flex items-center justify-between text-xs text-foreground-muted">
                  <span>{t("disease.batchSelected", { count: batchItems.length })}</span>
                  <button className="font-semibold text-tea-600 hover:underline" onClick={clearBatch}>
                    {t("disease.clearAll")}
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {batchItems.map((item) => (
                    <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg border border-border">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.preview} alt={item.file.name} className="h-full w-full object-cover" />
                      {item.result && (
                        <span
                          className={`absolute bottom-0 left-0 right-0 truncate px-1 py-0.5 text-center text-[9px] font-semibold text-white ${
                            item.result.isHealthy ? "bg-success/90" : "bg-danger/90"
                          }`}
                        >
                          {t(`diseases.${diseaseKeyMap[item.result.disease]}`)}
                        </span>
                      )}
                      {item.failed && (
                        <span className="absolute bottom-0 left-0 right-0 truncate bg-danger/90 px-1 py-0.5 text-center text-[9px] font-semibold text-white">
                          {t("disease.predictionFailed")}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeBatchItem(item.id);
                        }}
                        aria-label={t("disease.remove") ?? "Remove"}
                        className="absolute right-0.5 top-0.5 rounded-full bg-black/60 p-0.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <FiX size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}

            <Button className="mt-4 w-full" disabled={batchItems.length === 0 || batchLoading} onClick={handleAnalyzeBatch}>
              {batchLoading ? (
                <>
                  <FiLoader className="animate-spin" size={16} />
                  {t("disease.analyzingBatch", { done: batchProgress.done, total: batchProgress.total })}
                </>
              ) : (
                t("disease.analyzeAllButton")
              )}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">{t("disease.batchSummary")}</h3>
            </div>
            {batchCompleted.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  downloadCsv(
                    "batch_scan_results.csv",
                    [t("disease.tableFileName"), t("disease.tableResult"), t("disease.tableConfidence"), t("disease.tableSeverity")],
                    batchCompleted.map((b) => [
                      b.file.name,
                      t(`diseases.${diseaseKeyMap[b.result!.disease]}`),
                      `${b.result!.confidence}%`,
                      b.result!.isHealthy ? t("disease.healthyBadge") : t(`common.${severityKeyMap[b.result!.severity]}`),
                    ])
                  )
                }
              >
                <FiDownload size={13} /> {t("common.exportCsv")}
              </Button>
            )}
          </CardHeader>
          <CardBody>
            {batchCompleted.length === 0 && !batchLoading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiLayers size={28} />
                <p className="text-sm">{t("disease.batchEmptyResult")}</p>
              </div>
            )}
            {batchLoading && batchCompleted.length === 0 && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-foreground-muted">
                <FiLoader className="animate-spin text-tea-500" size={28} />
                <p className="text-sm">{t("disease.analyzingBatch", { done: batchProgress.done, total: batchProgress.total })}</p>
              </div>
            )}
            {batchCompleted.length > 0 && (
              <div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(batchSummary).map(([disease, count]) => (
                    <Badge key={disease} variant={disease === "Healthy" ? "success" : "danger"}>
                      {t(`diseases.${diseaseKeyMap[disease]}`)}: {count}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 max-h-64 space-y-2 overflow-y-auto">
                  {batchCompleted.map((b) => (
                    <div key={b.id} className="flex items-center justify-between gap-2 rounded-lg bg-surface-muted px-3 py-2 text-xs">
                      <span className="truncate text-foreground-muted">{b.file.name}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-medium text-foreground">{t(`diseases.${diseaseKeyMap[b.result!.disease]}`)}</span>
                        <Badge variant={b.result!.isHealthy ? "success" : riskVariant(b.result!.severity)}>
                          {b.result!.confidence.toFixed(0)}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
      )}

      <Card className="mt-4">
        <CardHeader>
          <div>
            <h3 className="font-semibold text-foreground">{t("disease.recentScans")}</h3>
            <p className="text-xs text-foreground-muted">{t("disease.recentScansNote")}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              downloadCsv(
                "recent_scans.csv",
                [
                  t("disease.tableBlock"),
                  t("disease.tableResult"),
                  t("disease.tableConfidence"),
                  t("disease.tableSeverity"),
                  t("disease.tableDate"),
                ],
                history.map((h) => [
                  h.block,
                  t(`diseases.${diseaseKeyMap[h.disease]}`),
                  `${h.confidence}%`,
                  t(`common.${severityKeyMap[h.severity]}`),
                  h.date,
                ])
              )
            }
          >
            <FiDownload size={13} /> {t("common.exportCsv")}
          </Button>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                  <th className="pb-2 font-semibold">{t("disease.tableBlock")}</th>
                  <th className="pb-2 font-semibold">{t("disease.tableResult")}</th>
                  <th className="pb-2 font-semibold">{t("disease.tableConfidence")}</th>
                  <th className="pb-2 font-semibold">{t("disease.tableSeverity")}</th>
                  <th className="pb-2 font-semibold">{t("disease.tableDate")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {history.map((h) => (
                  <tr key={h.id}>
                    <td className="py-2.5 font-medium text-foreground">{h.block}</td>
                    <td className="py-2.5 text-foreground-muted">{t(`diseases.${diseaseKeyMap[h.disease]}`)}</td>
                    <td className="py-2.5 text-foreground-muted">{h.confidence}%</td>
                    <td className="py-2.5">
                      <Badge variant={h.disease === "Healthy" ? "success" : riskVariant(h.severity)}>
                        {t(`common.${severityKeyMap[h.severity]}`)}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-foreground-muted">{h.date}</td>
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
