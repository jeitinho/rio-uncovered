// Stockage du choix de consentement cookies (RGPD). "unset" tant que le visiteur n'a pas
// répondu : dans ce cas aucun traceur n'est chargé.
export type ConsentChoice = "accepted" | "refused" | "unset";

const STORAGE_KEY = "jeitinho_consent";

export function getStoredConsent(): ConsentChoice {
  if (typeof window === "undefined") return "unset";
  const v = window.localStorage.getItem(STORAGE_KEY);
  return v === "accepted" || v === "refused" ? v : "unset";
}

export function storeConsent(choice: "accepted" | "refused") {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, choice);
}
