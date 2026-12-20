import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useDict } from "@/i18n/t";
import { getStoredConsent, storeConsent, type ConsentChoice } from "@/lib/analytics/consent";
import { loadTrackers, trackPageView, trackClickToSite } from "@/lib/analytics/trackers";

const dict = {
  fr: {
    text: "Nous utilisons des cookies de mesure d'audience pour comprendre comment le blog est lu. Vous pouvez les refuser à tout moment.",
    accept: "Accepter",
    refuse: "Refuser",
    manage: "Gérer mes cookies",
  },
  en: {
    text: "We use audience-measurement cookies to understand how the blog is read. You can refuse them at any time.",
    accept: "Accept",
    refuse: "Refuse",
    manage: "Manage cookies",
  },
  es: {
    text: "Utilizamos cookies de medición de audiencia para entender cómo se lee el blog. Puede rechazarlas en cualquier momento.",
    accept: "Aceptar",
    refuse: "Rechazar",
    manage: "Gestionar cookies",
  },
  pt: {
    text: "Usamos cookies de medição de audiência para entender como o blog é lido. Você pode recusá-los a qualquer momento.",
    accept: "Aceitar",
    refuse: "Recusar",
    manage: "Gerenciar cookies",
  },
  it: {
    text: "Utilizziamo cookie di misurazione dell'audience per capire come viene letto il blog. Puoi rifiutarli in qualsiasi momento.",
    accept: "Accetta",
    refuse: "Rifiuta",
    manage: "Gestisci cookie",
  },
  de: {
    text: "Wir verwenden Reichweitenmessungs-Cookies, um zu verstehen, wie der Blog gelesen wird. Sie können sie jederzeit ablehnen.",
    accept: "Akzeptieren",
    refuse: "Ablehnen",
    manage: "Cookies verwalten",
  },
  ru: {
    text: "Мы используем аналитические cookie, чтобы понимать, как читают блог. Вы можете отказаться от них в любой момент.",
    accept: "Принять",
    refuse: "Отклонить",
    manage: "Управление cookie",
  },
  nl: {
    text: "We gebruiken cookies voor bezoekersstatistieken, zodat we begrijpen hoe de blog gelezen wordt. Je kunt ze op elk moment weigeren.",
    accept: "Accepteren",
    refuse: "Weigeren",
    manage: "Cookies beheren",
  },
  no: {
    text: "Vi bruker cookies til besøksstatistikk for å forstå hvordan bloggen blir lest. Du kan når som helst avslå dem.",
    accept: "Godta",
    refuse: "Avslå",
    manage: "Administrer cookies",
  },
};

interface ConsentContextValue {
  consent: ConsentChoice;
  openBanner: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within ConsentProvider");
  return ctx;
}

const JEITINHO_SITE_HOST = "jeitinho.fr";

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentChoice>("unset");
  const [bannerOpen, setBannerOpen] = useState(false);
  const hydrated = useRef(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Lecture du choix stocké au montage (client uniquement — pas de localStorage côté SSR).
  useEffect(() => {
    const stored = getStoredConsent();
    setConsent(stored);
    setBannerOpen(stored === "unset");
    hydrated.current = true;
  }, []);

  // Charge les traceurs dès que le consentement est accepté.
  useEffect(() => {
    if (consent === "accepted") loadTrackers();
  }, [consent]);

  // PageView à chaque changement de route (une fois les traceurs chargés).
  useEffect(() => {
    if (consent === "accepted") trackPageView(pathname);
  }, [pathname, consent]);

  // Clic sur un lien vers jeitinho.fr (hors blog lui-même et ses sous-domaines) — mesure
  // l'apport du blog au site de la conciergerie.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const anchor = (e.target as HTMLElement)?.closest?.("a");
      const href = anchor?.getAttribute("href");
      if (!href) return;
      try {
        const url = new URL(href, window.location.href);
        if (url.hostname === JEITINHO_SITE_HOST) {
          trackClickToSite(url.href);
        }
      } catch {
        // href invalide ou relatif non résolvable — on ignore.
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  function accept() {
    storeConsent("accepted");
    setConsent("accepted");
    setBannerOpen(false);
  }

  function refuse() {
    storeConsent("refused");
    setConsent("refused");
    setBannerOpen(false);
  }

  return (
    <ConsentContext.Provider value={{ consent, openBanner: () => setBannerOpen(true) }}>
      {children}
      {bannerOpen && <ConsentBanner onAccept={accept} onRefuse={refuse} />}
    </ConsentContext.Provider>
  );
}

function ConsentBanner({ onAccept, onRefuse }: { onAccept: () => void; onRefuse: () => void }) {
  const t = useDict(dict);
  return (
    <div
      role="dialog"
      aria-label="Cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-cream px-5 py-4 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:px-8"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="text-sm text-muted-foreground">{t.text}</p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={onRefuse}
            className="rounded-[3px] border border-ink px-5 py-2.5 tracked-caps text-xs text-foreground hover:bg-cream-deep transition-colors"
          >
            {t.refuse}
          </button>
          <button
            onClick={onAccept}
            className="rounded-[3px] bg-primary px-5 py-2.5 tracked-caps text-xs text-primary-foreground hover:bg-terracotta-deep transition-colors"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ManageCookiesLink({ className }: { className?: string }) {
  const t = useDict(dict);
  const { openBanner } = useConsent();
  return (
    <button type="button" onClick={openBanner} className={className}>
      {t.manage}
    </button>
  );
}
