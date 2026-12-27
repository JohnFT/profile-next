// Umami custom events. No-op when the script is blocked or not loaded (local dev).
declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string | number>) => void };
  }
}

export function track(name: string, data?: Record<string, string | number>) {
  try {
    window.umami?.track(name, data);
  } catch {
    /* analytics must never break the page */
  }
}
