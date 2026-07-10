"use client";

import { useTranslation } from "react-i18next";
import { FiInfo } from "react-icons/fi";

export function DemoDataBanner({ note }: { note?: string }) {
  const { t } = useTranslation();
  return (
    <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-gold-200 bg-gold-50 px-4 py-3 text-sm text-gold-700">
      <FiInfo className="mt-0.5 shrink-0" size={16} />
      <p>
        {t("common.demoPrefix")} {note ?? t("common.demoDefault")}
      </p>
    </div>
  );
}
