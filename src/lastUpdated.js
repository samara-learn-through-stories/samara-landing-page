// "13 novembre 2026" / "November 13, 2026" from an ISO date injected at build time (see vite.config.js)
export function formatUpdated(iso, isFr) {
  return new Intl.DateTimeFormat(isFr ? "fr-FR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  }).format(new Date(iso));
}
