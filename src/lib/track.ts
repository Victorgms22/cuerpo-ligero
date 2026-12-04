// Meta Pixel helper. Safe when the pixel is blocked (fbq missing).
type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window {
    fbq?: Fbq;
  }
}

const CUSTOM_EVENTS = new Set<string>([]);

export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  const method = CUSTOM_EVENTS.has(event) ? "trackCustom" : "track";
  try {
    if (params) window.fbq(method, event, params);
    else window.fbq(method, event);
  } catch {
    /* ignore */
  }
}

/** Fires the event at most once per browser session. */
export function trackOnce(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const key = `px_once_${event}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    /* storage blocked: still fire */
  }
  track(event, params);
}

export const CHECKOUT_URL = "https://pay.cakto.com.br/3a5hzku_1375184";
export const PRICE = 7.99;

/* --- UTM passthrough: keep the ad parameters so they reach the checkout --- */

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "sck"];
const UTM_STORAGE_KEY = "cuerpo-ligero-utms";

type Utms = Record<string, string>;

function readUtms(): Utms {
  if (typeof window === "undefined") return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : {};
    return parsed && typeof parsed === "object" ? (parsed as Utms) : {};
  } catch {
    return {};
  }
}

/** Saves the ad parameters found in the current URL. Never overwrites with an empty value. */
export function captureUtms() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const stored = readUtms();
  let changed = false;
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value && stored[key] !== value) {
      stored[key] = value;
      changed = true;
    }
  }
  if (!changed) return;
  try {
    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    /* storage blocked: checkout link simply has no UTMs */
  }
}

/** Checkout link with the saved ad parameters appended, keeping the ones already there. */
export function checkoutUrl(): string {
  if (typeof window === "undefined") return CHECKOUT_URL;
  const url = new URL(CHECKOUT_URL);
  for (const [key, value] of Object.entries(readUtms())) {
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}
