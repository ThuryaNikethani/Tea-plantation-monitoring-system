"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";
import { navItems } from "@/lib/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import UserMenu from "./UserMenu";

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useTranslation();
  const current = navItems.find((item) => item.href === pathname);

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-surface/90 px-4 py-3 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-foreground-muted hover:bg-surface-muted lg:hidden"
        aria-label="Open menu"
      >
        <FiMenu size={20} />
      </button>

      <h2 className="hidden shrink-0 text-sm font-semibold text-foreground sm:block">
        {current ? t(`nav.${current.key}`) : pathname === "/settings" ? "Settings" : t("nav.overview")}
      </h2>

      <div className="relative ml-0 flex-1 sm:ml-4 sm:max-w-md">
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-foreground-muted" size={16} />
        <input
          type="text"
          placeholder={t("search") ?? ""}
          className="w-full rounded-xl border border-border bg-surface-muted py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-foreground-muted/70 focus:border-tea-400 focus:outline-none"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <LanguageSwitcher />
        <button
          onClick={() => router.push("/notifications")}
          className="relative rounded-xl border border-border bg-surface p-2.5 text-foreground-muted hover:bg-surface-muted"
          aria-label={t("notifications") ?? "Notifications"}
        >
          <FiBell size={17} />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>
        <UserMenu />
      </div>
    </header>
  );
}
