"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { FiAlertTriangle } from "react-icons/fi";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-md">
        <CardBody className="flex flex-col items-center gap-3 py-10 text-center">
          <FiAlertTriangle className="text-gold-500" size={36} />
          <h1 className="text-xl font-bold text-foreground">{t("notFound.title")}</h1>
          <p className="text-sm text-foreground-muted">{t("notFound.body")}</p>
          <Link href="/">
            <Button className="mt-2">{t("notFound.backHome")}</Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}
