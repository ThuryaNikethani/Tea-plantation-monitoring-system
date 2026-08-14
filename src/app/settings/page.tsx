"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiUser, FiBell, FiGlobe, FiMoon, FiHelpCircle } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";
import { applyTheme, getStoredTheme } from "@/lib/theme";
import { replayOnboarding } from "@/lib/onboarding";
import { usePageTitle } from "@/lib/usePageTitle";

const LANGS = [
  { code: "en", label: "English" },
  { code: "si", label: "සිංහල" },
  { code: "ta", label: "தமிழ்" },
];

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none";

export default function SettingsPage() {
  const { t, i18n } = useTranslation();
  usePageTitle(t("settings.title"));
  const [role, setRole] = useState("Estate Officer");
  const [location, setLocation] = useState("Pitigala Sri Lanka");

  const [alerts, setAlerts] = useState({
    disease: true,
    weather: true,
    fertilizer: true,
    harvest: false,
  });

  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    const stored = getStoredTheme();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from localStorage/matchMedia on mount, mirrors I18nProvider's post-mount language sync to avoid a hydration mismatch
    setDarkMode(stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  function handleThemeToggle(checked: boolean) {
    setDarkMode(checked);
    applyTheme(checked ? "dark" : "light");
  }

  return (
    <div>
      <SectionHeader title={t("settings.title")} subtitle={t("settings.subtitle")} />
      <DemoDataBanner note={t("settings.demoNote") ?? undefined} />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiUser size={16} className="text-tea-600" /> {t("settings.profile")}
              </h3>
              <p className="text-sm text-foreground-muted">{t("settings.profileSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{t("settings.role")}</span>
              <input className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground-muted">{t("settings.location")}</span>
              <input className={inputClass} value={location} onChange={(e) => setLocation(e.target.value)} />
            </label>
            <Button className="w-fit" onClick={() => toast.success(t("settings.profileSaved"))}>
              {t("settings.saveProfile")}
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiGlobe size={16} className="text-tea-600" /> {t("settings.language")}
              </h3>
              <p className="text-sm text-foreground-muted">{t("settings.languageSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col gap-2">
            {LANGS.map((l) => (
              <button
                key={l.code}
                onClick={() => i18n.changeLanguage(l.code)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  i18n.language === l.code
                    ? "bg-tea-600 text-white"
                    : "bg-surface-muted text-foreground hover:bg-tea-50"
                }`}
              >
                {l.label}
              </button>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiMoon size={16} className="text-tea-600" /> {t("settings.appearance")}
              </h3>
              <p className="text-sm text-foreground-muted">{t("settings.appearanceSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col divide-y divide-border">
            <div className="flex items-center justify-between gap-4 pb-3.5">
              <div>
                <p className="text-sm font-medium text-foreground">{t("settings.darkMode")}</p>
                <p className="text-xs text-foreground-muted">{t("settings.darkModeDesc")}</p>
              </div>
              <Toggle checked={darkMode} onChange={handleThemeToggle} label={t("settings.darkMode")} />
            </div>
            <div className="flex items-center justify-between gap-4 pt-3.5">
              <div>
                <p className="text-sm font-medium text-foreground">{t("settings.replayTour")}</p>
                <p className="text-xs text-foreground-muted">{t("settings.replayTourDesc")}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => replayOnboarding()}>
                <FiHelpCircle size={14} /> {t("settings.replayTour")}
              </Button>
            </div>
          </CardBody>
        </Card>

        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiBell size={16} className="text-tea-600" /> {t("settings.notificationPrefs")}
              </h3>
              <p className="text-sm text-foreground-muted">{t("settings.notificationPrefsSubtitle")}</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col divide-y divide-border">
            <PreferenceRow
              title={t("settings.diseaseAlerts")}
              description={t("settings.diseaseAlertsDesc")}
              checked={alerts.disease}
              onChange={(v) => setAlerts((a) => ({ ...a, disease: v }))}
            />
            <PreferenceRow
              title={t("settings.weatherAlerts")}
              description={t("settings.weatherAlertsDesc")}
              checked={alerts.weather}
              onChange={(v) => setAlerts((a) => ({ ...a, weather: v }))}
            />
            <PreferenceRow
              title={t("settings.fertilizerReminders")}
              description={t("settings.fertilizerRemindersDesc")}
              checked={alerts.fertilizer}
              onChange={(v) => setAlerts((a) => ({ ...a, fertilizer: v }))}
            />
            <PreferenceRow
              title={t("settings.harvestReminders")}
              description={t("settings.harvestRemindersDesc")}
              checked={alerts.harvest}
              onChange={(v) => setAlerts((a) => ({ ...a, harvest: v }))}
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function PreferenceRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-foreground-muted">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={title} />
    </div>
  );
}
