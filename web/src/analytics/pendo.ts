// Pendo Track Events. The Pendo agent attaches the visitor and account to every
// event, so the properties here only describe the event itself.
export type TrackEventProperties = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    pendo?: {
      track?: (event: string, properties?: TrackEventProperties) => void;
    };
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(event: string, properties: TrackEventProperties): void {
  try {
    window.pendo?.track?.(event, properties);
  } catch {
    // Tracking must never break the app.
  }
}

/** The number of days a trip covers, counting its start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number | null {
  const start = Date.parse(startDate);
  const end = Date.parse(endDate);
  if (Number.isNaN(start) || Number.isNaN(end)) return null;
  return Math.round((end - start) / 86_400_000) + 1;
}
