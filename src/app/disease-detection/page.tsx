"use client";

import { useCallback, useRef, useState } from "react";
import toast from "react-hot-toast";
import { FiUploadCloud, FiImage, FiLoader, FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Badge, riskVariant } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { treatmentGuide } from "@/lib/mockData";

interface ScanResult {
  disease: string;
  confidence: number;
  severity: "Low" | "Medium" | "High";
  isHealthy: boolean;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const history = [
  { id: "s1", block: "Block A1", disease: "Anthracnose", confidence: 89, severity: "Medium" as const, date: "2026-07-09" },
  { id: "s2", block: "Block C2", disease: "Healthy", confidence: 98, severity: "Low" as const, date: "2026-07-08" },
  { id: "s3", block: "Block B4", disease: "Red Leaf Spot", confidence: 92, severity: "High" as const, date: "2026-07-06" },
];

export default function DiseaseDetectionPage() {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    setSelectedFile(file);
    setResult(null);
  }, []);

  async function handleAnalyze() {
    if (!selectedFile) return;
    setLoading(true);
    setResult(null);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      const res = await fetch(`${API_URL}/predict`, { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Prediction failed");

      const scanResult: ScanResult = {
        disease: data.disease,
        confidence: data.confidence,
        severity: data.severity,
        isHealthy: data.isHealthy,
      };
      setResult(scanResult);
      toast.success(scanResult.isHealthy ? "Leaf looks healthy" : `${scanResult.disease} detected`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not reach detection service");
    } finally {
      setLoading(false);
    }
  }

  const guide = result ? treatmentGuide.find((t) => t.disease === result.disease) : undefined;

  return (
    <div>
      <SectionHeader
        title="Tea Leaf Disease Detection"
        subtitle="Upload a leaf photo to identify disease, confidence and severity"
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Upload Leaf Image</h3>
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
                <img src={preview} alt="Leaf preview" className="max-h-56 rounded-lg object-contain" />
              ) : (
                <>
                  <FiUploadCloud size={32} className="text-tea-500" />
                  <p className="text-sm font-medium text-foreground">Drag &amp; drop a leaf image here</p>
                  <p className="text-xs text-foreground-muted">or click to browse · JPG, PNG up to 10MB</p>
                </>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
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
                  Remove
                </button>
              </div>
            )}

            <Button className="mt-4 w-full" disabled={!preview || loading} onClick={handleAnalyze}>
              {loading ? (
                <>
                  <FiLoader className="animate-spin" size={16} /> Analyzing...
                </>
              ) : (
                "Analyze Leaf"
              )}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Detection Result</h3>
          </CardHeader>
          <CardBody>
            {!result && !loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-center text-foreground-muted">
                <FiAlertCircle size={28} />
                <p className="text-sm">Upload and analyze an image to see results here.</p>
              </div>
            )}
            {loading && (
              <div className="flex h-64 flex-col items-center justify-center gap-2 text-foreground-muted">
                <FiLoader className="animate-spin text-tea-500" size={28} />
                <p className="text-sm">Running MobileNetV2 classifier...</p>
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
                    <p className="text-lg font-bold text-foreground">{result.disease}</p>
                    <p className="text-xs text-foreground-muted">Confidence {result.confidence.toFixed(1)}%</p>
                  </div>
                  <Badge variant={result.isHealthy ? "success" : riskVariant(result.severity)} className="ml-auto">
                    {result.isHealthy ? "Healthy" : `${result.severity} severity`}
                  </Badge>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${result.isHealthy ? "bg-success" : "bg-tea-600"}`}
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>

                {guide ? (
                  <div className="mt-5 space-y-3 text-sm">
                    <div>
                      <p className="font-semibold text-foreground">Symptoms</p>
                      <p className="text-foreground-muted">{guide.symptoms}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Recommended Treatment</p>
                      <p className="text-foreground-muted">{guide.treatment}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Prevention</p>
                      <p className="text-foreground-muted">{guide.prevention}</p>
                    </div>
                  </div>
                ) : (
                  result.isHealthy && (
                    <p className="mt-5 text-sm text-foreground-muted">
                      No disease detected. Continue routine monitoring and scheduled fertilizer plan.
                    </p>
                  )
                )}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader>
          <div>
            <h3 className="font-semibold text-foreground">Recent Scans</h3>
            <p className="text-xs text-foreground-muted">Sample history — scan logging requires the database</p>
          </div>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-foreground-muted">
                  <th className="pb-2 font-semibold">Block</th>
                  <th className="pb-2 font-semibold">Result</th>
                  <th className="pb-2 font-semibold">Confidence</th>
                  <th className="pb-2 font-semibold">Severity</th>
                  <th className="pb-2 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {history.map((h) => (
                  <tr key={h.id}>
                    <td className="py-2.5 font-medium text-foreground">{h.block}</td>
                    <td className="py-2.5 text-foreground-muted">{h.disease}</td>
                    <td className="py-2.5 text-foreground-muted">{h.confidence}%</td>
                    <td className="py-2.5">
                      <Badge variant={h.disease === "Healthy" ? "success" : riskVariant(h.severity)}>{h.severity}</Badge>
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
