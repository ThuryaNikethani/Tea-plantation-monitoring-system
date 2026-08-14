"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiInfo } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth";
import { usePageTitle } from "@/lib/usePageTitle";

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const { signIn } = useAuth();
  usePageTitle(t("login.signIn"));
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    signIn();
    toast.success(t("login.signedIn"));
    router.push("/");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-7 shadow-[var(--shadow-soft)]">
        <div className="flex flex-col items-center text-center">
          <Image src="/logo/logo.png" alt="Athukorala Group (PVT) LTD." width={56} height={56} className="h-14 w-14 rounded-full object-contain" />
          <h1 className="mt-3 text-base font-bold text-foreground">Athukorala Group (PVT) LTD.</h1>
          <p className="text-xs text-foreground-muted">{t("tagline")}</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{t("login.username")}</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="estate.officer"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{t("login.password")}</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none"
            />
          </label>
          <Button type="submit" className="mt-1 w-full">
            {t("login.signIn")}
          </Button>
        </form>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-gold-200 bg-gold-50 px-3.5 py-3 text-xs text-gold-700">
          <FiInfo className="mt-0.5 shrink-0" size={14} />
          <p>{t("login.demoNote")}</p>
        </div>
      </div>
    </div>
  );
}
