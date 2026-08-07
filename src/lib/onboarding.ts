export const ONBOARDING_STORAGE_KEY = "app-onboarding-complete";
export const REPLAY_ONBOARDING_EVENT = "replay-onboarding";

export function hasSeenOnboarding(): boolean {
  if (typeof window === "undefined") return true;
  return localStorage.getItem(ONBOARDING_STORAGE_KEY) === "1";
}

export function markOnboardingComplete() {
  if (typeof window === "undefined") return;
  localStorage.setItem(ONBOARDING_STORAGE_KEY, "1");
}

export function replayOnboarding() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(REPLAY_ONBOARDING_EVENT));
}
