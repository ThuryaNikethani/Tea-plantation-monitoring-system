"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { FiX } from "react-icons/fi";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import I18nProvider from "./I18nProvider";
import OnboardingTour from "./OnboardingTour";
import { useAuth } from "@/lib/auth";

export default function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { authed } = useAuth();

  useEffect(() => {
    if (!authed && pathname !== "/login") router.replace("/login");
    if (authed && pathname === "/login") router.replace("/");
  }, [authed, pathname, router]);

  if (pathname === "/login") {
    return <I18nProvider>{children}</I18nProvider>;
  }

  if (!authed) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-tea-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <I18nProvider>
      <OnboardingTour />
      <div className="flex h-screen overflow-hidden">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full shadow-2xl">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute right-3 top-4 rounded-lg bg-surface-muted p-2 text-foreground-muted"
                aria-label="Close menu"
              >
                <FiX size={18} />
              </button>
            </div>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <main className="scrollbar-thin flex-1 overflow-y-auto bg-background px-4 py-6 sm:px-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </I18nProvider>
  );
}
