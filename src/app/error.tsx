"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiAlertCircle } from "react-icons/fi";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useTranslation();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="max-w-md">
        <CardBody className="flex flex-col items-center gap-3 py-10 text-center">
          <FiAlertCircle className="text-danger" size={36} />
          <h1 className="text-xl font-bold text-foreground">{t("errorPage.title")}</h1>
          <p className="text-sm text-foreground-muted">{t("errorPage.body")}</p>
          <Button className="mt-2" onClick={() => reset()}>
            {t("errorPage.tryAgain")}
          </Button>
        </CardBody>
      </Card>
    </div>
  );
}
