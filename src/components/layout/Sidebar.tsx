"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { navItems, type NavItem } from "@/lib/navigation";

const groups: NavItem["group"][] = ["monitor", "predict", "advise", "manage"];

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-surface">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <Image src="/logo/logo.png" alt="Athukorala Group (PVT) LTD." width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-contain" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold leading-tight text-foreground">{t("brand")}</p>
          <p className="truncate text-xs text-foreground-muted">{t("tagline")}</p>
        </div>
      </div>

      <nav className="scrollbar-thin flex-1 overflow-y-auto px-3 pb-4">
        {groups.map((group) => (
          <div key={group} className="mb-4">
            <p className="mb-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-foreground-muted/70">
              {t(`group.${group}`)}
            </p>
            <div className="flex flex-col gap-0.5">
              {navItems
                .filter((item) => item.group === group)
                .map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={onNavigate}
                      className={clsx(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-tea-600 text-white shadow-sm"
                          : "text-foreground-muted hover:bg-surface-muted hover:text-foreground"
                      )}
                    >
                      <Icon size={17} className="shrink-0" />
                      <span className="truncate">{t(`nav.${item.key}`)}</span>
                    </Link>
                  );
                })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-tea-50 p-3.5">
          <p className="text-xs font-semibold text-tea-700">Athukorala Group (PVT) LTD</p>
          <p className="mt-0.5 text-[11px] text-tea-600/80">{t("common.decisionSupportSystem")}</p>
        </div>
      </div>
    </div>
  );
}
