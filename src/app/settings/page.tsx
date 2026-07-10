"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import toast from "react-hot-toast";
import { FiUser, FiBell, FiGlobe } from "react-icons/fi";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Toggle } from "@/components/ui/Toggle";
import { DemoDataBanner } from "@/components/ui/DemoDataBanner";

const LANGS = [
  { code: "en", label: "English" },
  { code: "si", label: "සිංහල" },
  { code: "ta", label: "தமிழ்" },
];

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground focus:border-tea-400 focus:outline-none";

export default function SettingsPage() {
  const { i18n } = useTranslation();
  const [role, setRole] = useState("Estate Officer");
  const [location, setLocation] = useState("Pitigala Sri Lanka");

  const [alerts, setAlerts] = useState({
    disease: true,
    weather: true,
    fertilizer: true,
    harvest: false,
  });

  return (
    <div>
      <SectionHeader title="Settings" subtitle="Account, notification and language preferences" />
      <DemoDataBanner note="These preferences are stored locally for preview only — user accounts and saved settings require the backend." />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiUser size={16} className="text-tea-600" /> Profile
              </h3>
              <p className="text-sm text-foreground-muted">Displayed in the account menu</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col gap-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground-muted">Role</span>
              <input className={inputClass} value={role} onChange={(e) => setRole(e.target.value)} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-foreground-muted">Estate / Location</span>
              <input className={inputClass} value={location} onChange={(e) => setLocation(e.target.value)} />
            </label>
            <Button className="w-fit" onClick={() => toast.success("Profile saved")}>
              Save Profile
            </Button>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiGlobe size={16} className="text-tea-600" /> Language
              </h3>
              <p className="text-sm text-foreground-muted">Interface language across the app</p>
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

        <Card className="xl:col-span-2">
          <CardHeader>
            <div>
              <h3 className="flex items-center gap-2 font-semibold text-foreground">
                <FiBell size={16} className="text-tea-600" /> Notification Preferences
              </h3>
              <p className="text-sm text-foreground-muted">Choose which alerts you want to receive</p>
            </div>
          </CardHeader>
          <CardBody className="flex flex-col divide-y divide-border">
            <PreferenceRow
              title="Disease Alerts"
              description="High disease-risk detections across estate divisions"
              checked={alerts.disease}
              onChange={(v) => setAlerts((a) => ({ ...a, disease: v }))}
            />
            <PreferenceRow
              title="Weather Alerts"
              description="Heavy rainfall, high humidity and storm warnings"
              checked={alerts.weather}
              onChange={(v) => setAlerts((a) => ({ ...a, weather: v }))}
            />
            <PreferenceRow
              title="Fertilizer Reminders"
              description="Scheduled application dates for each block"
              checked={alerts.fertilizer}
              onChange={(v) => setAlerts((a) => ({ ...a, fertilizer: v }))}
            />
            <PreferenceRow
              title="Harvest Reminders"
              description="Optimal plucking window notifications"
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
