"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiSettings, FiLogOut } from "react-icons/fi";
import { useAuth } from "@/lib/auth";

export default function UserMenu() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { signOut } = useAuth();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t("common.accountMenu") ?? "Account menu"}
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-tea-600 text-sm font-bold text-white hover:bg-tea-700"
      >
        AT
      </button>
      {open && (
        <div className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-soft)]">
          <div className="px-3.5 py-3">
            <p className="text-sm font-semibold text-foreground">{t("userMenu.role")}</p>
            <p className="text-xs text-foreground-muted">{t("userMenu.location")}</p>
          </div>
          <div className="border-t border-border py-1.5">
            <button
              onClick={() => {
                setOpen(false);
                router.push("/settings");
              }}
              className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm text-foreground hover:bg-surface-muted"
            >
              <FiSettings size={15} className="text-foreground-muted" />
              {t("common.settings")}
            </button>
            <button
              onClick={() => {
                setOpen(false);
                signOut();
                toast(t("userMenu.signedOut"));
                router.push("/login");
              }}
              className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left text-sm text-danger hover:bg-surface-muted"
            >
              <FiLogOut size={15} />
              {t("common.signOut")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
