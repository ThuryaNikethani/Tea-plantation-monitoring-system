"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiGrid, FiCamera, FiEye, FiTrendingUp, FiDroplet, FiMap, FiCalendar, FiCheckCircle, FiX } from "react-icons/fi";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/Button";
import { hasSeenOnboarding, markOnboardingComplete, REPLAY_ONBOARDING_EVENT } from "@/lib/onboarding";

const STEP_KEYS = ["welcome", "disease", "nutrient", "yield", "fertilizer", "risk", "calendar"] as const;

const STEP_ICONS: Record<(typeof STEP_KEYS)[number], IconType> = {
  welcome: FiGrid,
  disease: FiCamera,
  nutrient: FiEye,
  yield: FiTrendingUp,
  fertilizer: FiDroplet,
  risk: FiMap,
  calendar: FiCalendar,
};

export default function OnboardingTour() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!hasSeenOnboarding()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time check of localStorage on mount, avoids SSR/client hydration mismatch
      setOpen(true);
    }
    function handleReplay() {
      setStep(0);
      setOpen(true);
    }
    window.addEventListener(REPLAY_ONBOARDING_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_ONBOARDING_EVENT, handleReplay);
  }, []);

  function close() {
    markOnboardingComplete();
    setOpen(false);
  }

  if (!open) return null;

  const isLast = step === STEP_KEYS.length - 1;
  const key = STEP_KEYS[step];
  const Icon = STEP_ICONS[key];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl">
        <button
          type="button"
          onClick={close}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-foreground-muted hover:bg-surface-muted"
          aria-label={t("onboarding.skip")}
        >
          <FiX size={16} />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-tea-100 text-tea-700">
          <Icon size={22} />
        </div>

        <h3 className="mt-4 text-lg font-bold text-foreground">{t(`onboarding.steps.${key}.title`)}</h3>
        <p className="mt-2 text-sm text-foreground-muted">{t(`onboarding.steps.${key}.body`)}</p>

        <div className="mt-5 flex items-center justify-center gap-1.5">
          {STEP_KEYS.map((k, i) => (
            <span
              key={k}
              className={`h-1.5 rounded-full transition-all ${i === step ? "w-5 bg-tea-600" : "w-1.5 bg-surface-muted"}`}
            />
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button type="button" onClick={close} className="text-xs font-semibold text-foreground-muted hover:text-foreground">
            {t("onboarding.skip")}
          </button>
          <div className="flex items-center gap-2">
            {step > 0 && (
              <Button variant="outline" size="sm" onClick={() => setStep((s) => s - 1)}>
                {t("onboarding.back")}
              </Button>
            )}
            {isLast ? (
              <Button size="sm" onClick={close}>
                <FiCheckCircle size={14} /> {t("onboarding.getStarted")}
              </Button>
            ) : (
              <Button size="sm" onClick={() => setStep((s) => s + 1)}>
                {t("onboarding.next")}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
