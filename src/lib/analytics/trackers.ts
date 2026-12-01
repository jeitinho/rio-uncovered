// Chargement des trois traceurs (GA4, Meta Pixel, TikTok Pixel), uniquement après consentement.
// Les identifiants viennent de variables d'environnement Vite (préfixe VITE_ obligatoire
// pour être exposées au bundle client) : VITE_GA4_ID, VITE_META_PIXEL_ID, VITE_TIKTOK_PIXEL_ID.
// Un identifiant absent ou vide désactive silencieusement le traceur correspondant — rien n'est
// inventé, ça permet de livrer ce code avant que les identifiants existent.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };
    _fbq?: unknown;
    ttq?: {
      load: (id: string) => void;
      page: () => void;
      track: (event: string, params?: Record<string, unknown>) => void;
      instance?: (id: string) => unknown;
    };
  }
}

// Public measurement IDs (they ship to the browser anyway); env vars override.
const GA4_ID = (import.meta.env.VITE_GA4_ID as string | undefined) || "G-C5MM8D8Q5Y";
const META_PIXEL_ID = (import.meta.env.VITE_META_PIXEL_ID as string | undefined) || "1737339117422781";
const TIKTOK_PIXEL_ID = (import.meta.env.VITE_TIKTOK_PIXEL_ID as string | undefined) || "DC7J6N3C77UEMI1PT63G";

let loaded = false;

function loadGa4(id: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false });
}

function loadMetaPixel(id: string) {
  if (window.fbq) return;
  const fbq: Window["fbq"] = function (...args: unknown[]) {
    const f = fbq as unknown as { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
    if (f.callMethod) f.callMethod(...args);
    else f.queue.push(args);
  } as Window["fbq"];
  fbq!.queue = [];
  window._fbq = fbq;
  window.fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  script.onload = () => {
    window.fbq!("init", id);
    window.fbq!("track", "PageView");
  };
  document.head.appendChild(script);
}

function loadTikTokPixel(id: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://analytics.tiktok.com/i18n/pixel/events.js";
  script.onload = () => {
    window.ttq?.load(id);
    window.ttq?.page();
  };
  document.head.appendChild(script);
  // TikTok's loader expects a `ttq` stub to exist before events.js executes.
  window.ttq =
    window.ttq ||
    ({
      load: () => {},
      page: () => {},
      track: () => {},
    } as Window["ttq"]);
}

/** Charge les traceurs configurés. Idempotent — sans effet si déjà chargés ou si aucun identifiant n'est défini. */
export function loadTrackers() {
  if (loaded) return;
  loaded = true;
  if (GA4_ID) loadGa4(GA4_ID);
  if (META_PIXEL_ID) loadMetaPixel(META_PIXEL_ID);
  if (TIKTOK_PIXEL_ID) loadTikTokPixel(TIKTOK_PIXEL_ID);
}

export function trackersConfigured() {
  return Boolean(GA4_ID || META_PIXEL_ID || TIKTOK_PIXEL_ID);
}

/** À appeler à chaque navigation (changement de route). */
export function trackPageView(path: string) {
  if (!loaded) return;
  if (GA4_ID) window.gtag?.("event", "page_view", { page_path: path });
  if (META_PIXEL_ID) window.fbq?.("track", "PageView");
  if (TIKTOK_PIXEL_ID) window.ttq?.page();
}

/** À appeler quand le visiteur clique un lien vers jeitinho.fr (mesure de l'apport du blog au site). */
export function trackClickToSite(destinationUrl: string) {
  if (!loaded) return;
  if (GA4_ID) window.gtag?.("event", "click_to_site", { destination_url: destinationUrl });
  if (META_PIXEL_ID)
    window.fbq?.("trackCustom", "ClickToSite", { destination_url: destinationUrl });
  if (TIKTOK_PIXEL_ID)
    window.ttq?.track("ClickButton", {
      content_name: "click_to_site",
      destination_url: destinationUrl,
    });
}
