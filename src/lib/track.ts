// Meta Pixel helper. Safe when the pixel is blocked (fbq missing).
type Fbq = (...args: unknown[]) => void;
declare global {
  interface Window {
    fbq?: Fbq;
  }
}

const CUSTOM_EVENTS = new Set(["QuizStart"]);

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
