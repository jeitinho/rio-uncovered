// Article registry — importe chaque article et expose des helpers.
import type { Article } from "./types";

import { article as ipanema } from "./articles/ipanema-guide-complet";
import { article as copacabana } from "./articles/copacabana-guide-complet";
import { article as leblon } from "./articles/leblon-guide-complet";
import { article as botafogo } from "./articles/botafogo-guide-complet";
import { article as flamengo } from "./articles/flamengo-guide-complet";
import { article as gloria } from "./articles/gloria-guide-complet";
import { article as catete } from "./articles/catete-guide-complet";
import { article as lapa } from "./articles/lapa-guide-complet";
import { article as lagoa } from "./articles/lagoa-guide-complet";
import { article as jardim } from "./articles/jardim-botanico-guide-complet";
import { article as barra } from "./articles/barra-da-tijuca-guide-complet";
import { article as santaTeresa } from "./articles/santa-teresa-guide-complet";
import { article as urca } from "./articles/urca-guide-complet";
import { article as joa } from "./articles/joa-guide-complet";

import { article as rio25 } from "./articles/25-meilleures-choses-a-faire-rio";
import { article as carnaval } from "./articles/preparer-carnaval-rio";
import { article as maracana } from "./articles/guide-maracana";
import { article as ilha } from "./articles/ilha-grande-excursion";
import { article as gastro } from "./articles/guide-gastronomie-rio";
import { article as doisirmaos } from "./articles/randonnee-dois-irmaos";
import { article as conseils } from "./articles/conseils-pratiques-avant-partir-rio";
import { article as securite } from "./articles/securite-a-rio-ce-qu-il-faut-savoir";
import { article as hebergements } from "./articles/ou-loger-a-rio-comparatif-quartiers";
import { article as itineraire } from "./articles/itineraire-5-jours-rio";
import { article as reveillon } from "./articles/reveillon-rio-copacabana";
import { article as pagode } from "./articles/soiree-pagode-madureira";
import { article as baileFunk } from "./articles/baile-funk-guide";
import { article as budgetVoyage } from "./articles/budget-voyage-rio";
import { article as choisirPlage } from "./articles/comment-choisir-sa-plage-rio";
import { article as nuitCarioca } from "./articles/comprendre-la-nuit-carioca";
import { article as couchersSoleil } from "./articles/couchers-de-soleil-caches-rio";
import { article as erreursRio } from "./articles/erreurs-a-eviter-a-rio";
import { article as marchesRio } from "./articles/marches-bonnes-affaires-rio";
import { article as marquesBresiliennes } from "./articles/marques-bresiliennes-a-rapporter";
import { article as payerPix } from "./articles/payer-au-bresil-pix";
import { article as mangerPetitBudget } from "./articles/petit-budget-manger-rio";
import { article as brunchsRio } from "./articles/petits-dejeuners-brunchs-rio";
import { article as plagesNiteroi } from "./articles/plages-niteroi";
import { article as plagesZoneOuest } from "./articles/plages-zone-ouest-rio";
import { article as quandPartir } from "./articles/quand-partir-a-rio";
import { article as restaurantsRomantiques } from "./articles/restaurants-romantiques-rio";
import { article as esimRio } from "./articles/rester-connecte-rio-esim";
import { article as roadTripNordeste } from "./articles/road-trip-nordeste";
import { article as rodizios } from "./articles/rodizios-fruits-de-mer-rio";
import { article as rooftops } from "./articles/rooftops-bars-vue-rio";
import { article as sambaLapa } from "./articles/samba-a-lapa";
import { article as seDeplacer } from "./articles/se-deplacer-a-rio";
import { article as vivreCarioca } from "./articles/vivre-comme-un-carioca";
import { article as pharmacies } from "./articles/pharmacies-a-rio";

// NOUVEAU — reste du cluster "Vie pratique locale" (pilier Rio au quotidien)
import { article as courses } from "./articles/courses-supermarches-a-rio";
import { article as argent } from "./articles/retirer-argent-distributeurs-rio";
import { article as soigner } from "./articles/se-soigner-a-rio";
import { article as laveries } from "./articles/laveries-pressings-rio";
import { article as urgences } from "./articles/numeros-urgence-adresses-utiles-rio";
import { article as horaires } from "./articles/horaires-a-la-carioca";

// NOUVEAU — guides
import { article as postos } from "./articles/les-postos"; // <-- CORRIGÉ : suppression du .ts
import { article as sambaRioDeJaneiro } from "./articles/samba-rio-de-janeiro";
import { article as funkCariocaRio } from "./articles/funk-carioca-rio-de-janeiro";
import { article as favelas } from "./articles/guide-favelas-rocinha-vidigal-ppg";

// NOUVEAU — nouveaux articles équipe jeitinho (septembre 2026)
import { article as footballCarioca } from "./articles/football-carioca-torcidas-rio";
import { article as pedraDaGavea } from "./articles/randonnee-pedra-da-gavea";
import { article as pedraBonita } from "./articles/pedra-bonita-parapente-rio";
import { article as florestaTijuca } from "./articles/floresta-da-tijuca-rio";
import { article as voyagerSeule } from "./articles/voyager-seule-a-rio";
import { article as rioEnFamille } from "./articles/rio-en-famille-avec-enfants";
import { article as airbnbOuHotel } from "./articles/airbnb-ou-hotel-a-rio";
import { article as logerCarnaval } from "./articles/loger-a-rio-pour-le-carnaval";
import { article as sambodromo } from "./articles/billets-sambodromo-rio";
import { article as blocos } from "./articles/blocos-de-rue-carnaval-rio";
import { article as petropolis } from "./articles/excursion-petropolis-rio";
import { article as buzios } from "./articles/excursion-buzios-rio";
import { article as paraty } from "./articles/excursion-paraty-rio";
import { article as rio3Jours } from "./articles/rio-en-3-jours";
import { article as rio10Jours } from "./articles/rio-en-10-jours-excursions";
import { article as rockInRio } from "./articles/rock-in-rio-guide";
import { article as calendrierEvenements } from "./articles/calendrier-evenements-rio";
import { article as prainhaGrumari } from "./articles/prainha-grumari-plages-sauvages-rio";

// Publication agent — décembre 2026
import { article as arriverAeroport } from "./articles/arriver-a-rio-aeroport";
import { article as copacabanaHauteSaison } from "./articles/copacabana-haute-saison";
import { article as christRedempteurCorcovado } from "./articles/christ-redempteur-corcovado";

export const ARTICLES: Article[] = [
  pagode,
  baileFunk,
  budgetVoyage,
  choisirPlage,
  nuitCarioca,
  couchersSoleil,
  erreursRio,
  marchesRio,
  marquesBresiliennes,
  payerPix,
  mangerPetitBudget,
  brunchsRio,
  plagesNiteroi,
  plagesZoneOuest,
  quandPartir,
  restaurantsRomantiques,
  esimRio,
  roadTripNordeste,
  rodizios,
  rooftops,
  sambaLapa,
  seDeplacer,
  vivreCarioca,
  pharmacies,
  courses,
  argent,
  soigner,
  laveries,
  urgences,
  horaires,
  postos,
  sambaRioDeJaneiro,
  funkCariocaRio,
  favelas,

  ipanema,
  copacabana,
  leblon,
  botafogo,
  flamengo,
  gloria,
  catete,
  lapa,
  lagoa,
  jardim,
  barra,
  santaTeresa,
  urca,
  joa,

  rio25,
  carnaval,
  maracana,
  ilha,
  gastro,
  doisirmaos,
  conseils,
  securite,
  hebergements,
  itineraire,
  reveillon,

  footballCarioca,
  pedraDaGavea,
  pedraBonita,
  florestaTijuca,
  voyagerSeule,
  rioEnFamille,
  airbnbOuHotel,
  logerCarnaval,
  sambodromo,
  blocos,
  petropolis,
  buzios,
  paraty,
  rio3Jours,
  rio10Jours,
  rockInRio,
  calendrierEvenements,
  prainhaGrumari,
  arriverAeroport,
  copacabanaHauteSaison,
  christRedempteurCorcovado,
];

export function getAllArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => (a.date > b.date ? -1 : 1));
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return getAllArticles().filter((a) => a.category === categorySlug);
}

export function getFeatured(): Article[] {
  return getAllArticles().filter((a) => a.featured);
}

export function getPopular(): Article[] {
  return getAllArticles().filter((a) => a.popular);
}

export function getGuides(): Article[] {
  return getAllArticles().filter((a) => a.guide);
}

export function getRelated(article: Article, limit = 3): Article[] {
  const tagSet = new Set(article.tags);

  return getAllArticles()
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      article: a,
      score:
        (a.category === article.category ? 3 : 0) +
        a.tags.filter((t) => tagSet.has(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.article);
}

export function getAdjacent(slug: string): {
  prev?: Article;
  next?: Article;
} {
  const all = getAllArticles();
  const i = all.findIndex((a) => a.slug === slug);

  if (i === -1) return {};

  return {
    prev: all[i + 1],
    next: all[i - 1],
  };
}