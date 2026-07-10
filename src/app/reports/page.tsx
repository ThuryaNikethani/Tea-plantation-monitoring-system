"use client";

import { FiFileText, FiDownload } from "react-icons/fi";
import toast from "react-hot-toast";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { reportTypes } from "@/lib/mockData";

async function generateReport(title: string) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();

  doc.setFillColor(46, 84, 41);
  doc.rect(0, 0, 210, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text("Athukorala Tea Factory — Pitigala Sri Lanka", 14, 12);
  doc.setFontSize(11);
  doc.text(title, 14, 20);

  doc.setTextColor(20, 30, 20);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 38);
  doc.setDrawColor(225, 221, 208);
  doc.line(14, 42, 196, 42);

  doc.setFontSize(11);
  doc.text(
    "This is a sample report layout. Once the backend is connected, this document will be populated\nwith live plantation, disease and yield data for the selected period.",
    14,
    52
  );

  doc.save(`${title.replace(/\s+/g, "_")}.pdf`);
}

export default function ReportsPage() {
  return (
    <div>
      <SectionHeader title="Downloadable Reports" subtitle="Generate professional PDF summaries per module" />
      <DemoDataBanner note="Generated PDFs currently contain a placeholder layout — wire up backend data to populate real figures." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {reportTypes.map((r) => (
          <Card key={r.id}>
            <CardBody>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tea-100 text-tea-700">
                <FiFileText size={18} />
              </div>
              <h3 className="mt-3 font-semibold text-foreground">{r.title}</h3>
              <p className="mt-1 text-sm text-foreground-muted">{r.description}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 w-full"
                onClick={() => {
                  toast.promise(generateReport(r.title), {
                    loading: "Generating PDF...",
                    success: "Report downloaded",
                    error: "Failed to generate report",
                  });
                }}
              >
                <FiDownload size={14} /> Generate PDF
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
