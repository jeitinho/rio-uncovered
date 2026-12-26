import type { Article } from "../types";
import hero from "@/assets/article-itineraire-5-jours-rio.jpg";

export const article: Article = {
  slug: "christ-redempteur-corcovado",
  title: "Christ Rédempteur (Corcovado) : comment y monter, à quelle heure, et éviter la foule",
  titleAccent: "Christ Rédempteur",
  description: "Train, van, voiture ou randonnée : comment monter au Christ Rédempteur, à quelle heure y aller et ce qui change avec les travaux jusqu'en mai 2027.",
  category: "activites",
  tags: ["Christ Rédempteur", "Corcovado", "Cristo Redentor", "Trem do Corcovado", "Paineiras", "randonnée", "vivre à Rio"],
  date: "2026-12-26",
  author: "rafael",
  hero,
  heroAlt: "Silhouette du Christ Rédempteur au sommet du Corcovado au coucher du soleil, au-dessus de la baie de Guanabara",
  featured: false,
  relatedServices: [
    {
      label: "Christ Rédempteur avec JEITINHO",
      href: "https://jeitinho.fr/experiences/christ-redempteur",
      description: "Visite privée de 3 h avec un guide local, billet du Trem do Corcovado inclus. À partir de 40 € par personne.",
    },
  ],
  sections: [
    { type: "p", text: "C'est l'image de Rio que tout le monde a en tête avant même d'atterrir : le Christ Rédempteur, bras ouverts au sommet du Corcovado, au-dessus de la baie de Guanabara. C'est aussi la visite qui demande le plus d'organisation. Il y a plusieurs façons de monter, des billets à réserver, des créneaux plus calmes que d'autres et, jusqu'en mai 2027, des travaux qui changent un peu la visite au sommet." },
    { type: "p", text: "Ce guide fait le tri pour vous : les quatre façons de monter, ce qu'il faut savoir sur les billets, le bon moment pour y aller et nos conseils si vous vivez à Rio. Les prix et horaires cités ont été vérifiés sur les sites officiels le 24 décembre 2026. Ils peuvent changer : jetez un œil au site de l'opérateur avant de partir." },

    { type: "h2", text: "Le Christ Rédempteur en bref" },
    { type: "p", text: "La statue a été inaugurée le 12 octobre 1931, le jour de Notre-Dame d'Aparecida, patronne du Brésil. Le projet est porté par l'ingénieur brésilien Heitor da Silva Costa. L'artiste Carlos Oswald dessine la version finale, celle des bras ouverts en forme de croix, et le sculpteur Paul Landowski réalise les modèles de la tête et des mains. Le visage est sculpté par le Roumain Gheorghe Leonida. La statue est en béton armé, recouverte d'une mosaïque de pierre à savon (stéatite) venue du Minas Gerais." },
    { type: "p", text: "Quelques chiffres : 38 mètres de haut, 28 mètres d'envergure, et un sommet à 710 mètres au-dessus de la mer. En juillet 2007, le Christ a été élu parmi les Sept Merveilles du monde moderne. Au pied du monument se trouve la chapelle Notre-Dame-d'Aparecida : c'est aussi un sanctuaire, géré par l'archidiocèse de Rio." },

    { type: "h3", text: "Ce qui change jusqu'en mai 2027 : les travaux au sommet" },
    { type: "p", text: "Les escalators qui menaient à la plateforme ont été retirés le 3 août 2026 pour être remplacés. D'après le site officiel du train, les travaux, financés par Petrobras, doivent se terminer fin mai 2027. Le site reste ouvert, mais avec trois conséquences concrètes :" },
    { type: "ul", items: [
      "<strong>La capacité au sommet est réduite de moitié</strong> : moins de billets par créneau, donc des créneaux qui se remplissent plus vite.",
      "<strong>Les 80 dernières marches se font à pied</strong> : les ascenseurs et les escaliers fonctionnent jusqu'au deuxième niveau, puis on termine par l'escalier de pierre. Depuis la gare, le parcours compte 220 marches au total, dont une partie est couverte par les ascenseurs.",
      "<strong>Pour les personnes à mobilité réduite</strong>, l'ICMBio (l'organisme qui gère le parc national) met à disposition des monte-escaliers et des fauteuils au poste d'accueil. Ils ne fonctionnent pas sous la pluie ni sur sol mouillé.",
    ] },

    { type: "h2", text: "Les quatre façons de monter au Corcovado" },
    { type: "p", text: "Le Christ se trouve dans le Parc national de la Tijuca. On ne peut pas monter jusqu'en haut avec sa propre voiture ni marcher sur la route du Corcovado : il faut passer par le train, les vans officiels ou le sentier de randonnée." },

    { type: "h3", text: "1. Le train à crémaillère depuis Cosme Velho" },
    { type: "p", text: "C'est l'option classique : le Trem do Corcovado part de sa gare de Cosme Velho (Rua Cosme Velho, 513) et grimpe à travers la forêt atlantique jusqu'au pied du monument. Selon le site officiel (tremdocorcovado.rio), il circule tous les jours de 8 h à 18 h, avec un départ toutes les 20 minutes. Les horaires peuvent changer sans préavis pour raisons techniques ou météo." },
    { type: "p", text: "Tarifs affichés sur le site officiel au 24/12/2026 :" },
    { type: "ul", items: [
      "<strong>Adulte</strong> : 134 R$",
      "<strong>Enfant de 7 à 11 ans</strong> : 107 R$",
      "<strong>Enfant jusqu'à 6 ans</strong> : gratuit, sur les genoux d'un adulte et avec une pièce d'identité",
      "<strong>Tarifs réduits réservés aux Brésiliens</strong> : 70 R$ pour les plus de 60 ans, 107 R$ pour les étudiants, les jeunes titulaires de l'ID Jovem et les personnes en situation de handicap (justificatifs demandés)",
    ] },
    { type: "p", text: "Le billet est attribué à un horaire : l'embarquement suit l'heure indiquée dessus. Les poussettes doivent rester pliées pendant tout le trajet. Achetez uniquement sur le site officiel : il demande lui-même de vérifier l'adresse avant de payer." },

    { type: "h3", text: "2. Les vans officiels Paineiras Corcovado" },
    { type: "p", text: "La concession Paineiras Corcovado fait monter des vans officiels jusqu'au monument. Le billet comprend l'aller-retour en van et l'accès au Christ, avec un arrêt obligatoire au Centro de Visitantes Paineiras. Les points de départ :" },
    { type: "ul", items: [
      "<strong>Copacabana, Praça do Lido</strong> : Avenida Atlântica, entre les rues Belfort Roxo et Ronald de Carvalho, à une dizaine de minutes à pied du métro Cardeal Arcoverde.",
      "<strong>Largo do Machado</strong> : devant l'église Nossa Senhora da Glória, à deux minutes du métro Largo do Machado.",
      "<strong>Centro, cathédrale métropolitaine</strong> : Avenida República do Chile, 245. Ce point de départ fonctionne depuis le 23 septembre 2026, de 7 h à 16 h.",
      "<strong>Centro de Visitantes Paineiras</strong> : Estrada das Paineiras, dans le parc national. Il n'y a pas de parking : venez en VTC ou en taxi.",
    ] },
    { type: "p", text: "D'après la concession, citée par le Diário do Rio le 1er septembre 2026, les embarquements ont lieu de 7 h à 18 h selon les places disponibles, avec un nombre limité de billets par créneau. Il est conseillé d'arriver au moins 15 minutes avant le départ et de vérifier la date, l'heure et le point d'embarquement avant de payer. Les vans ont transporté un million de visiteurs entre janvier et août 2026, un record : réservez à l'avance sur paineirascorcovado.com.br, où sont affichés les tarifs à jour." },

    { type: "h3", text: "3. En Uber ou en taxi jusqu'aux Paineiras" },
    { type: "p", text: "Vous pouvez monter en VTC ou en taxi jusqu'au Centro de Visitantes Paineiras, puis prendre la van officielle pour le dernier tronçon : au-delà, la route est fermée aux véhicules non autorisés. Profitez de l'arrêt pour visiter le centre lui-même, installé dans l'ancien Hôtel das Paineiras : restaurant, boutique, exposition permanente « Floresta Protetora » sur la forêt et le Bar Mirante Paineiras." },

    { type: "h3", text: "4. À pied : le sentier depuis le Parque Lage" },
    { type: "p", text: "Pour les marcheurs, le sentier part du Parque Lage (Rua Jardim Botânico, 414) et monte à travers la forêt jusqu'aux Paineiras puis au Christ. Le site de la Trilha Transcarioca le décrit ainsi : 3,3 km, plus environ 1 km jusqu'au Christ, autour de 2 h 30 de marche, difficulté modérée, avec des marches métalliques sur les passages les plus raides et plusieurs points d'eau." },
    { type: "p", text: "Le règlement du parc national (protocole en vigueur depuis le 2 mars 2026) fixe quelques règles :" },
    { type: "ul", items: [
      "l'entrée sur le sentier ferme à 15 h ;",
      "il faut signer un formulaire de connaissance des risques au poste de départ ;",
      "un guide n'est pas obligatoire ;",
      "l'accès à la zone du monument se paie aussi pour les marcheurs, avec une billetterie ouverte de 8 h à 17 h. Vérifiez le tarif et les moyens de paiement avant de partir.",
    ] },
    { type: "p", text: "Partez tôt, à plusieurs, avec de l'eau et de bonnes chaussures, et n'emportez que l'essentiel. Nos repères pour marcher sereinement sont dans notre article <a href=\"/blog/securite-a-rio-ce-qu-il-faut-savoir\">Sécurité à Rio : ce qu'il faut vraiment savoir</a>." },

    { type: "h2", text: "Billets : ce qu'il faut retenir" },
    { type: "ul", items: [
      "<strong>Réservez à l'avance</strong>, surtout de décembre à mars et pendant les travaux : avec une capacité réduite de moitié, les créneaux partent plus vite.",
      "<strong>Achetez sur les sites officiels</strong> : tremdocorcovado.rio pour le train, paineirascorcovado.com.br pour les vans.",
      "<strong>Notez votre créneau et votre point de départ</strong> : le billet est daté et l'embarquement suit l'heure indiquée.",
      "<strong>Gardez une pièce d'identité</strong> pour les tarifs enfants et réduits.",
    ] },
    { type: "aeviter", title: "À éviter", text: "Acheter un billet à un vendeur de rue ou sur un site qui n'est pas celui de l'opérateur. En cas de doute, passez par le site officiel ou par une offre encadrée." },

    { type: "h2", text: "Quelle heure choisir ?" },
    { type: "p", text: "Trois éléments comptent : la foule, la lumière et les nuages." },
    { type: "ul", items: [
      "<strong>La foule</strong> : d'après Paineiras Corcovado, les créneaux de 12 h à 18 h sont en général moins fréquentés. Les premiers départs du matin sont prisés, réservez-les tôt.",
      "<strong>La lumière</strong> : le Manuel JEITINHO recommande la lumière entre 7 h et 9 h ou après 17 h pour les plus belles photos. Une montée en fin d'après-midi combine souvent les deux avantages.",
      "<strong>Les nuages</strong> : le sommet se retrouve régulièrement dans la brume. Avant de partir, regardez le Corcovado depuis la ville : si le Christ est caché, mieux vaut décaler la visite si votre billet le permet.",
    ] },
    { type: "conseil", title: "Le conseil Jeitinho", text: "Gardez deux ou trois jours possibles dans votre séjour pour le Christ, et choisissez au dernier moment celui où le ciel est dégagé." },

    { type: "h2", text: "Nos conseils pour profiter sans la foule" },
    { type: "ul", items: [
      "Évitez si possible le week-end et les jours fériés, où les Cariocas montent aussi.",
      "En haut, faites d'abord le tour de la plateforme pour les vues sur le Pain de Sucre, la Lagoa et les plages, puis revenez au pied de la statue quand les groupes redescendent.",
      "Prévoyez de l'eau, de la crème solaire et un coupe-vent : il fait souvent plus frais et plus venteux au sommet.",
      "Les drones de loisir sont interdits au Corcovado.",
    ] },

    { type: "h2", text: "Combiner la visite" },
    { type: "p", text: "Le Corcovado se marie bien avec ses voisins :" },
    { type: "ul", items: [
      "<strong>Santa Teresa</strong> : le quartier bohème, à rejoindre après le train de Cosme Velho. Le Manuel JEITINHO conseille le Parque das Ruínas pour l'un des plus beaux couchers de soleil de Santa Teresa, avec vue sur le centre et la baie. Tout le quartier dans notre <a href=\"/blog/santa-teresa-guide-complet\">guide complet de Santa Teresa</a>.",
      "<strong>Parque Lage et Jardim Botânico</strong> : au départ du sentier, le Parque Lage abrite le Plage Café, que le Manuel recommande pour un brunch « face au Corcovado ». Le Jardin botanique est juste à côté : voyez notre <a href=\"/blog/jardim-botanico-guide-complet\">guide complet du Jardim Botânico</a>.",
    ] },

    { type: "h2", text: "Si vous vivez à Rio" },
    { type: "ul", items: [
      "<strong>Les tarifs réduits du train</strong> (seniors, étudiants, ID Jovem) sont réservés aux Brésiliens selon le site officiel. Si vous êtes résident étranger, renseignez-vous auprès de l'opérateur avant d'acheter plutôt que de compter sur une réduction au guichet.",
      "<strong>Le sentier du Parque Lage</strong> est une sortie sportive appréciée des Cariocas : partez tôt en semaine, entre amis, et gardez en tête que l'entrée sur le sentier ferme à 15 h.",
      "<strong>Si vous travaillez dans le Centro</strong>, le départ des vans à la cathédrale métropolitaine, ouvert depuis septembre 2026, vous évite de traverser la ville.",
      "<strong>Quand vos proches viennent vous voir</strong>, réservez leurs billets dès que leurs dates sont fixées : jusqu'en mai 2027, la capacité au sommet reste réduite de moitié.",
      "<strong>Pour un moment au calme sans monter tout en haut</strong>, le Centro de Visitantes Paineiras et son bar panoramique sont une étape agréable en soi.",
    ] },

    { type: "faq", items: [
      { q: "Peut-on y aller avec des enfants ?", a: "Oui. Dans le train, les enfants jusqu'à 6 ans voyagent gratuitement sur les genoux d'un adulte, avec une pièce d'identité, et les poussettes doivent rester pliées. Pendant les travaux, prévoyez les 80 dernières marches à pied." },
      { q: "Le site est-il accessible en fauteuil roulant ?", a: "Le complexe dispose d'ascenseurs et de sanitaires adaptés, mais pendant les travaux la plateforme se rejoint par un escalier de 80 marches. L'ICMBio prête des monte-escaliers et des fauteuils au poste d'accueil, hors pluie et sol mouillé. Les vans demandent de les contacter à l'avance en cas de besoins particuliers." },
      { q: "Que faire si le sommet est dans les nuages ?", a: "Si votre billet le permet, décalez. Sinon, profitez de la forêt et du Centro de Visitantes Paineiras : la vue se dégage parfois en quelques minutes." },
      { q: "Train ou van : lequel choisir ?", a: "Le train offre la montée dans la forêt depuis Cosme Velho ; les vans partent de Copacabana, du Largo do Machado, du Centro ou des Paineiras, plus près de votre hôtel. Dans les deux cas, réservez votre créneau à l'avance." },
    ] },

    { type: "h2", text: "Y aller avec un guide" },
    { type: "p", text: "Vous préférez ne rien avoir à organiser ? JEITINHO propose l'expérience <a href=\"https://jeitinho.fr/experiences/christ-redempteur\">Christ Rédempteur</a> : une visite privée de 3 heures avec un guide local, le billet du Trem do Corcovado inclus, à partir de 40 € par personne (guide francophone en option, +50 €)." },

    { type: "p", text: "<em>Sources (consultées les 23 et 24/12/2026) : Trem do Corcovado, site officiel (informations utiles et page travaux des escalators) ; Paineiras Corcovado, page « Official Van Ride » ; Diário do Rio, 01/09/2026 et 11/07/2025 ; Sopa Cultural, 18/09/2026 ; Parque Nacional da Tijuca / ICMBio, protocole opérationnel de visite PROV n° 01/2026 du 23/02/2026 ; Trilha Transcarioca, section Paineiras/Corcovado x Parque Lage ; Sanctuaire du Christ Rédempteur (Google Arts & Culture) ; National Geographic Brasil, 17/07/2023 ; Manuel JEITINHO.</em>" },
  ],
};
