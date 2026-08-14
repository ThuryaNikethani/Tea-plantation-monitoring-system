"use client";

import { useTranslation } from "react-i18next";
import { FiFileText, FiDownload } from "react-icons/fi";
import toast from "react-hot-toast";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { reportTypes } from "@/lib/mockData";
import { usePageTitle } from "@/lib/usePageTitle";

async function generateReport(title: string, header: string, generatedLabel: string, body: string) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();

  doc.setFillColor(46, 84, 41);
  doc.rect(0, 0, 210, 28, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(header, 14, 12);
  doc.setFontSize(11);
  doc.text(title, 14, 20);

  doc.setTextColor(20, 30, 20);
  doc.setFontSize(10);
  doc.text(`${generatedLabel} ${new Date().toLocaleDateString()}`, 14, 38);
  doc.setDrawColor(225, 221, 208);
  doc.line(14, 42, 196, 42);

  doc.setFontSize(11);
  doc.text(body, 14, 52);

  doc.save(`${title.replace(/\s+/g, "_")}.pdf`);
}

export default function ReportsPage() {
  const { t } = useTranslation();
  usePageTitle(t("reports.title"));
  return (
    <div>
      <SectionHeader title={t("reports.title")} subtitle={t("reports.subtitle")} />
      <DemoDataBanner note={t("reports.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {reportTypes.map((r) => {
          const title = t(`reportsData.${r.id}.title`);
          return (
            <Card key={r.id}>
              <CardBody>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-tea-100 text-tea-700">
                  <FiFileText size={18} />
                </div>
                <h3 className="mt-3 font-semibold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-foreground-muted">{t(`reportsData.${r.id}.description`)}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                  onClick={() => {
                    toast.promise(
                      generateReport(title, t("reports.pdfHeader"), t("reports.pdfGenerated"), t("reports.pdfBody")),
                      {
                        loading: t("reports.loading"),
                        success: t("reports.success"),
                        error: t("reports.error"),
                      }
                    );
                  }}
                >
                  <FiDownload size={14} /> {t("reports.generateButton")}
                </Button>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
