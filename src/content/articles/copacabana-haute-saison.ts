import type { Article } from "../types";
import hero from "@/assets/copacabana-2.jpg";

export const article: Article = {
  slug: "copacabana-haute-saison",
  title: "Copacabana en haute saison : vivre la plage de décembre à mars",
  titleAccent: "Copacabana",
  description: "Plage, chaleur, affluence et 31 décembre : nos conseils pour profiter de Copacabana de décembre à mars, en voyage ou si vous vivez à Rio.",
  category: "plages",
  tags: ["Copacabana", "haute saison", "plages", "Réveillon", "chaleur", "vivre à Rio"],
  date: "2026-12-19",
  author: "rafael",
  hero,
  heroAlt: "Vue sur la plage de Copacabana depuis le Forte de Copacabana",
  featured: false,
  relatedServices: [
    {
      label: "La Soirée du 31 JEITINHO",
      href: "https://jeitinho.fr/reveillon",
      description: "Espace privatisé sur la plage de Copacabana, pieds dans le sable, espace bar avec tables et chaises. 150 € par personne, en vente jusqu'au 31/12 à 20 h (heure de Rio).",
    },
  ],
  sections: [
    { type: "p", text: "De décembre à mars, Copacabana change de rythme. Il fait plus chaud, la plage se remplit dès le matin, les prix montent et tout le quartier se prépare au 31 décembre. C'est la plus belle saison pour profiter de la mer, à condition de savoir comment s'y prendre." },
    { type: "p", text: "Ce guide s'adresse à ceux qui découvrent Rio pendant l'été austral comme à ceux qui y vivent toute l'année : comment lire la plage quand tout Rio y est, comment gérer la chaleur, et comment vivre le 31 décembre à Copacabana sans stress. Pour le portrait complet du quartier (histoire, adresses, sorties), commencez par notre <a href=\"/blog/copacabana-guide-complet\">guide complet de Copacabana</a>." },

    { type: "h2", text: "La haute saison à Copacabana, concrètement" },
    { type: "p", text: "Dans le Manuel JEITINHO, décembre à mars est la période idéale « pour le soleil et la plage » : chaud, animé, parfait pour profiter de la plage et de la vie nocturne. C'est aussi la période où les prix et l'affluence sont au plus haut. Mois par mois, d'après le calendrier du Manuel (températures indicatives) :" },
    { type: "ul", items: [
      "<strong>Décembre</strong> : Noël, Réveillon et feu d'artifice à Copacabana. Prix très élevés, affluence très élevée, de 23 à 31 °C.",
      "<strong>Janvier</strong> : chaud et ensoleillé, fêtes sur les plages. Prix élevés, affluence très élevée, de 24 à 32 °C.",
      "<strong>Février</strong> : le Carnaval (dates variables) et les blocos de rue. Prix élevés, affluence très élevée, de 24 à 32 °C.",
      "<strong>Mars</strong> : la fin de l'été, encore animée. Prix et affluence élevés, de 24 à 31 °C.",
    ] },
    { type: "p", text: "En clair : réservez tôt, attendez-vous à du monde, et organisez vos journées autour de la chaleur plutôt que contre elle." },

    { type: "h2", text: "La plage au quotidien quand tout Rio y est" },
    { type: "h3", text: "Le bon horaire : tôt le matin" },
    { type: "p", text: "Le Manuel est formel : les plages sont beaucoup plus calmes avant 10 h. C'est aussi le moment le plus agréable pour marcher sur la promenade Roberto Burle Marx, avant que le sable ne brûle." },
    { type: "p", text: "Autre particularité à connaître : Copacabana et le Leme perdent la lumière beaucoup plus tôt qu'Ipanema et Leblon, car le soleil se couche tôt derrière les immeubles. Si vous êtes matinal, profitez de Copa et du Leme ; si vous vous levez tard, Ipanema et Leblon vous laisseront davantage de lumière en fin de journée." },

    { type: "h3", text: "Lire la plage : postos, Leme et Forte" },
    { type: "p", text: "Les plages de Rio sont découpées en postos (postes de secours), et les Cariocas s'en servent comme points de rendez-vous plutôt que les adresses : « On se retrouve au Posto 5 ». En haute saison, choisir son posto, c'est choisir son ambiance. Notre article <a href=\"/blog/postos-plages-rio\">Les postos de Rio</a> les passe en revue un par un." },
    { type: "p", text: "Côté Leme, le Manuel conseille « le meilleur des deux mondes » : le Rasta Beach pour l'ambiance en journée (musique, cocktails, jeunes Cariocas), puis une plage plus paisible en direction du Forte do Leme. En dehors de ce spot, Copacabana reste une plage plutôt familiale, dont l'animation baisse assez vite en fin d'après-midi." },

    { type: "h3", text: "Barracas et vendeurs : demandez le prix avant" },
    { type: "p", text: "Les barracas louent chaises et parasols et servent à boire et à manger ; chacune a un nom ou un numéro, ce qui permet de retrouver facilement ses amis. Les vendeurs ambulants font partie de la culture de la plage : produits frais, typiques et souvent délicieux. Ils font un travail physique sous un soleil très fort : si vous négociez, faites-le avec respect." },
    { type: "aeviter", title: "À éviter", text: "Commander un produit dont le prix n'est pas clairement affiché. S'il n'est pas visible, demandez-le avant de consommer. Les kiosques pratiquent souvent des prix différents selon les produits : demandez toujours la carte." },
    { type: "p", text: "Pour les toilettes, comptez environ 3 à 6 R$ aux postos et dans la plupart des kiosques : gardez un peu de monnaie sur vous. Les stations de métro et les centres commerciaux disposent de toilettes gratuites." },

    { type: "h3", text: "Se baigner : regardez le bulletin de l'INEA" },
    { type: "p", text: "La qualité de l'eau varie, surtout après les orages d'été. L'INEA, l'institut de l'environnement de l'État de Rio, publie chaque semaine un bulletin de « balneabilidade » qui indique quelles plages sont « próprias » (propres à la baignade). Il recommande aussi d'éviter de se baigner dans les premières heures qui suivent une pluie, et près des sorties d'eaux pluviales et des canaux. Consultez-le sur inea.rj.gov.br avant d'aller vous baigner." },

    { type: "h2", text: "Chaleur : les bons réflexes" },
    { type: "p", text: "L'été carioca peut être écrasant. Depuis 2024, la Prefeitura applique un protocole de lutte contre la chaleur extrême à cinq niveaux, de NC1 à NC5, fixés selon la température et l'humidité de l'air et suivis notamment par le Centro de Operações Rio (COR). Selon le niveau, la ville peut émettre des alertes et modifier ou suspendre certains services. Le 14 décembre 2026, Rio est passée au niveau 3, qui correspond à des températures de 36 à 40 °C pendant au moins trois jours consécutifs." },
    { type: "p", text: "Les recommandations du secrétariat municipal de la Santé, rappelées ce jour-là :" },
    { type: "ul", items: [
      "Buvez de l'eau toute la journée, même sans soif, et limitez l'alcool et les boissons très sucrées.",
      "Évitez le soleil entre 10 h et 16 h ; crème solaire, vêtements légers, lunettes et casquette.",
      "Proposez régulièrement de l'eau aux enfants et aux personnes âgées, et privilégiez les repas légers.",
      "En cas de malaise ou de vertiges, rendez-vous dans une unité de santé.",
    ] },
    { type: "conseil", title: "Le conseil Jeitinho", text: "Pour les plus belles photos, le Manuel recommande la lumière entre 7 h et 9 h ou après 17 h. Ce sont aussi les heures les plus supportables pour profiter de la plage." },

    { type: "h2", text: "Le 31 décembre à Copacabana" },
    { type: "p", text: "Le Réveillon de Copacabana est le sommet de la haute saison. Pour la tradition du blanc et d'Iemanjá, et les conseils pour vivre la soirée sereinement, lisez notre article <a href=\"/blog/reveillon-rio-copacabana\">Réveillon à Copacabana : le Nouvel An le plus mythique du monde</a>." },
    { type: "p", text: "Voici ce qu'annonce la programmation officielle publiée par Riotur le 19 novembre 2026 pour la nuit du 31 décembre au 1er janvier :" },
    { type: "ul", items: [
      "<strong>Palco Rio</strong>, à partir de 18 h : DJ JP, Djavan, Simone Mendes, Xande de Pilares avec Revelação, un invité surprise, Pedro Sampaio et l'école de samba Unidos do Viradouro.",
      "<strong>Palco Amstel Brasilidades</strong> : Monobloco avec l'Orquestra Petrobras Sinfônica, Gilsons, BK, Yan et l'école de samba Beija-Flor de Nilópolis.",
      "<strong>Palco Leme</strong> : musique gospel (artistes à confirmer).",
      "<strong>À minuit</strong> : douze minutes de feu d'artifice, tiré depuis 19 barges en mer, et un spectacle de drones.",
    ] },
    { type: "p", text: "Avant même le 31, Riotur annonce un « Encontro de Natal » gratuit le 26 décembre sur le Palco Rio, avec Zeca Pagodinho, Alcione et Jorge Aragão." },

    { type: "h3", text: "Y aller en métro : le passeport Réveillon" },
    { type: "p", text: "Le soir du 31, le métro fonctionne en opération spéciale, de 19 h le 31 décembre à 5 h le 1er janvier, et il faut un passeport Réveillon aller-retour : 15,80 R$ selon le site du MetrôRio (consulté le 17/12/2026)." },
    { type: "ul", items: [
      "<strong>Où l'acheter</strong> : sur l'application ou le site du MetrôRio jusqu'au 31/12 à 18 h (carte de crédit ou PIX), dans la limite de 10 passeports par achat. Au guichet de la station Carioca, la vente papier n'a lieu que du 15 au 20 décembre, de 10 h à 19 h.",
      "<strong>À l'aller</strong> : vous entrez avec le QR code dans la tranche horaire achetée ; la station Cardeal Arcoverde ne sert qu'à la descente.",
      "<strong>Au retour</strong>, de minuit à 5 h : on ne peut monter qu'à Cardeal Arcoverde, Siqueira Campos, Cantagalo, General Osório et Jardim Oceânico, avec le bracelet remis à l'aller.",
      "<strong>Pendant l'opération</strong> : cartes MetrôRio, RioCard, Jaé et paiement sans contact ne sont pas acceptés. Votre passeport est votre seul titre.",
    ] },
    { type: "bonasavoir", title: "Bon à savoir", text: "Les conditions peuvent évoluer d'ici au 31. Vérifiez-les sur metrorio.com.br/reveillon la veille de la soirée." },

    { type: "h3", text: "Fêter le 31 sur le sable, sans la cohue" },
    { type: "p", text: "Vous avez déjà votre vol et votre logement, ou vous vivez à Rio ? JEITINHO organise la Soirée du 31 : un espace privatisé sur la plage de Copacabana, pieds dans le sable, avec un espace bar, des tables et des chaises à disposition toute la soirée. 150 € par personne, réglés en une fois ; consommations et apéritif non inclus. En vente jusqu'au 31 décembre 2026 à 20 h (heure de Rio), ou jusqu'à épuisement des places : <a href=\"https://jeitinho.fr/reveillon\">réserver la Soirée du 31 sur jeitinho.fr</a>." },

    { type: "h2", text: "Si vous vivez à Rio" },
    { type: "p", text: "Expatriés, étudiants, stagiaires : pour vous, la haute saison, c'est Copacabana qui se remplit autour de chez vous. Quelques habitudes aident à en profiter." },
    { type: "ul", items: [
      "<strong>Gardez la plage pour la semaine et le matin.</strong> Avant 10 h, la plage est beaucoup plus calme, même en janvier.",
      "<strong>Vivez à deux rues de la mer.</strong> Le Manuel le rappelle : c'est là que commencent les vrais commerces de quartier et les meilleurs restaurants, et les prix y sont souvent beaucoup plus intéressants que sur l'Avenida Atlântica.",
      "<strong>Suivez les alertes chaleur</strong> de la Prefeitura et du COR : elles annoncent les changements de niveau et leurs conséquences sur les services.",
      "<strong>Pour le 31, achetez votre passeport métro tôt</strong> et retenez que votre carte de transport et le sans-contact ne passent plus pendant l'opération spéciale du soir.",
      "<strong>Profitez des rendez-vous gratuits de la saison</strong>, comme l'Encontro de Natal du 26 décembre annoncé par Riotur.",
    ] },

    { type: "h2", text: "Une journée type en haute saison" },
    { type: "p", text: "Le Manuel propose ce rythme à ceux qui passent plusieurs jours à Copacabana, et il colle parfaitement à la chaleur de l'été :" },
    { type: "ol", items: [
      "<strong>Le matin</strong> : promenade le long de la plage jusqu'au Forte de Copacabana, avant la chaleur.",
      "<strong>À midi</strong> : déjeuner en bord de mer, ou à deux rues de la plage pour des prix plus doux.",
      "<strong>En fin d'après-midi</strong> : la Mureta do Leme, ou le coucher de soleil au Forte de Copacabana.",
      "<strong>Le soir</strong> : un verre dans un quiosque face à la mer (le Manuel cite les quiosques Brahma, Skol, Fuego et Nativoo) ou au Baixo Copa, pub de quartier à l'ambiance authentique.",
    ] },
    { type: "p", text: "Côté restaurants, le Manuel retient notamment Yaya Comidaria (cuisine brésilienne revisitée, coup de cœur JEITINHO), Chicharrón (cuisine péruvienne) et Parlá! Trattoria (cuisine italienne). Les autres adresses sont dans notre <a href=\"/blog/copacabana-guide-complet\">guide complet de Copacabana</a>." },

    { type: "faq", items: [
      { q: "Faut-il réserver son logement longtemps à l'avance ?", a: "Le Manuel classe les prix de décembre parmi les plus élevés de l'année, et ceux de janvier à mars comme élevés : plus vous réservez tôt, plus vous avez de choix." },
      { q: "Peut-on se baigner tous les jours à Copacabana ?", a: "Cela dépend de la qualité de l'eau, qui varie surtout après la pluie. Consultez le bulletin hebdomadaire de l'INEA et évitez la baignade dans les premières heures après un orage." },
      { q: "Le métro est-il la meilleure option le soir du 31 ?", a: "C'est l'option officielle mise en place pour la soirée, avec passeport obligatoire de 19 h à 5 h. Choisissez bien votre tranche horaire à l'aller et gardez le bracelet pour le retour." },
    ] },

    { type: "p", text: "<em>Sources (consultées le 17/12/2026) : Manuel JEITINHO ; Riotur, « Rio Réveillon 2027 : confira a programação completa », publié le 19/11/2026 ; MetrôRio, page Réveillon ; INEA, Boletim de Balneabilidade do Estado do RJ ; Diário do Rio, « Prefeitura do Rio alerta para calor nível 3 », 14/12/2026 ; jeitinho.fr/reveillon.</em>" },
  ],
};
