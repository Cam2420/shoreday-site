export type Choice = "none" | "analytics" | "reddit" | "both";
const key = "shoreday_privacy_v1";
const change = "shoreday-privacy";
let sessionChoice: Choice | null = null;

export function privacySignal() {
  return typeof navigator !== "undefined" &&
    (navigator.doNotTrack === "1" ||
      ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true));
}

export function choice(): Choice | null {
  if (privacySignal()) return "none";
  if (sessionChoice) return sessionChoice;
  try {
    const value = window.localStorage.getItem(key);
    if (value === "none" || value === "analytics" || value === "reddit" || value === "both") return value;
  } catch {
    // No stored permission when storage is blocked.
  }
  return null;
}

export function allows(purpose: "analytics" | "reddit", value = choice()) {
  return value === "both" || value === purpose;
}

export function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  return () => window.removeEventListener(change, listener);
}

export function saveChoice(value: Choice) {
  if (privacySignal()) return;
  sessionChoice = value;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // The choice still works for this document.
  }
  window.dispatchEvent(new Event(change));
}

export function syncOtherTabs() {
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      sessionChoice = null;
      window.dispatchEvent(new Event(change));
    }
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== key && event.key !== null) return;
    sessionChoice = null;
    window.dispatchEvent(new Event(change));
  });
}
