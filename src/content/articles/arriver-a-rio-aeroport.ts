import type { Article } from "../types";
import hero from "@/assets/hero-blog.jpg";

export const article: Article = {
  slug: "arriver-a-rio-aeroport",
  title: "Arriver à Rio : de l'aéroport (Galeão ou Santos Dumont) à votre logement",
  titleAccent: "Arriver à Rio",
  description: "Galeão ou Santos Dumont : formalités, internet, argent et les meilleures façons de rejoindre Copacabana ou Ipanema depuis l'aéroport de Rio en 2026.",
  category: "transports",
  tags: ["aéroport", "Galeão", "Santos Dumont", "transferts", "transports", "préparer son voyage"],
  date: "2026-12-12",
  author: "rafael",
  hero,
  heroAlt: "Plage animée de Rio de Janeiro au coucher du soleil avec des promeneurs",
  featured: false,
  guide: true,
  relatedServices: [
    {
      label: "Transfert aéroport Jeitinho",
      href: "https://jeitinho.fr/services/transferts",
      description: "Accueil à Galeão ou Santos Dumont, chauffeur qui parle votre langue et suivi du vol, jusqu'à votre logement.",
    },
    {
      label: "Pack Connecté Brésil",
      href: "https://jeitinho.fr/services/arrivee-connectivite",
      description: "eSIM 16 Go, aide à l'activation et mise en place du PIX pour être connecté dès l'atterrissage.",
    },
  ],
  sections: [
    { type: "p", text: "Que vous veniez pour dix jours de vacances ou pour vous installer, les deux premières heures donnent le ton. Vous sortez d'un vol de onze heures, il fait chaud, votre téléphone cherche le réseau et des chauffeurs vous proposent une course dès la porte franchie." },
    { type: "p", text: "Ce guide vous dit quoi faire, dans l'ordre : passer les formalités, vous connecter, payer, puis rejoindre la Zona Sul (Copacabana, Ipanema, Leblon, Botafogo) sans stress ni mauvaise surprise. Si vous arrivez pour un stage, des études, un poste ou une nouvelle vie à Rio, une partie vous est consacrée plus bas." },

    { type: "h2", text: "Galeão ou Santos Dumont : quel aéroport pour quel vol ?" },
    { type: "h3", text: "Galeão (GIG) : les vols internationaux depuis l'Europe" },
    { type: "p", text: "Si vous arrivez de Paris, Lisbonne, Madrid ou Francfort, vous atterrissez à l'aéroport international Tom Jobim, que tout le monde appelle « Galeão » (site officiel : <a href=\"https://www.riogaleao.com\" target=\"_blank\" rel=\"noopener\">riogaleao.com</a>). Il se trouve sur l'Ilha do Governador, au nord de la ville : la Zona Sul est de l'autre côté de Rio, et c'est ce trajet qui demande un peu de préparation." },
    { type: "h3", text: "Santos Dumont (SDU) : les vols intérieurs, au bord de la baie" },
    { type: "p", text: "Santos Dumont accueille surtout les vols intérieurs (São Paulo, Brasília, Salvador…). Il est posé au bord de la baie de Guanabara, en plein Centro. Si vous enchaînez un vol intérieur, c'est l'aéroport le plus simple : vous êtes à quelques minutes du centre historique et à un trajet de métro de la Zona Sul." },

    { type: "h2", text: "À l'atterrissage : les formalités et les premiers réflexes" },
    { type: "h3", text: "Immigration et douane : ce qu'on vous demande" },
    { type: "p", text: "Selon les Conseils aux voyageurs du ministère des Affaires étrangères (page « Entrée / séjour », mise à jour le 15 septembre 2026), les Français sont dispensés de visa pour un séjour touristique de moins de 90 jours, dans la limite de 90 jours sur une période de 180 jours, sans renouvellement possible. Votre passeport doit être valable au moins six mois après la date de retour, et vous devez pouvoir présenter un billet de retour ou de sortie du Brésil. Gardez-le à portée de main, sur papier ou dans votre téléphone." },
    { type: "p", text: "Vous voyagez avec un enfant franco-brésilien, seul ou avec un seul parent ? La même page rappelle qu'il lui faut une autorisation de sortie du territoire signée par les deux parents (ou par celui qui ne voyage pas) : les autorités brésiliennes sont strictes sur ce point." },
    { type: "bonasavoir", title: "Bon à savoir", text: "Les règles d'entrée changent : vérifiez-les sur <a href=\"https://www.diplomatie.gouv.fr/fr/information-par-pays/bresil/conseils-aux-voyageurs-entree-sejour\" target=\"_blank\" rel=\"noopener\">diplomatie.gouv.fr</a> dans la semaine qui précède votre départ." },

    { type: "h3", text: "Internet dès l'arrivée : eSIM ou Wi-Fi de l'aéroport" },
    { type: "p", text: "Sans internet, pas d'Uber, pas de carte, pas de WhatsApp pour prévenir votre logement. Le plus simple est d'installer une eSIM brésilienne <strong>avant de partir</strong> et de l'activer à l'atterrissage. Nous avons comparé les options dans notre article <a href=\"/blog/rester-connecte-rio-esim\">Rester connecté à Rio dès l'arrivée : eSIM et applications indispensables</a>. Avant d'acheter quoi que ce soit, vérifiez votre forfait auprès de votre opérateur : certains forfaits français incluent déjà de la data au Brésil, les autres facturent l'itinérance." },
    { type: "p", text: "Vous préférez ne rien gérer ? Le <a href=\"https://jeitinho.fr/services/arrivee-connectivite\">Pack Connecté Brésil de JEITINHO</a> comprend une eSIM 16 Go, l'aide à l'activation et la mise en place du PIX. Le Wi-Fi de l'aéroport dépanne pour commander une course, mais ne comptez pas dessus pour tout le séjour." },

    { type: "h3", text: "Retirer ou payer : carte, PIX, distributeurs" },
    { type: "p", text: "À Rio, la carte bancaire sans contact passe presque partout et les applis de VTC débitent directement votre carte : vous n'avez pas besoin de liquide pour quitter l'aéroport. Si vous voulez quelques réais en poche, le ministère des Affaires étrangères conseille de privilégier les distributeurs installés à l'intérieur des centres commerciaux ou des agences bancaires, et de ne jamais perdre votre carte de vue (le clonage est fréquent). Pour aller plus loin : <a href=\"/blog/payer-au-bresil-pix\">Payer comme un Brésilien : PIX, carte et argent liquide à Rio</a>." },

    { type: "h2", text: "Rejoindre la Zona Sul depuis Galeão" },
    { type: "h3", text: "Uber / 99 : où les prendre, combien de temps prévoir" },
    { type: "p", text: "C'est l'option que nous recommandons à la plupart des voyageurs : le prix est affiché avant de commander, le trajet est suivi et vous n'avez pas à sortir d'argent. Le site de l'aéroport indique un point d'embarquement exclusif Uber au niveau des arrivées : en sortant de la zone d'arrivée, tournez à gauche. Il sert aux vols internationaux comme aux vols intérieurs." },
    { type: "p", text: "Commandez la course une fois devant le point de prise en charge, téléphone en main le moins longtemps possible, et vérifiez la plaque avant de monter. Le temps de trajet dépend surtout du trafic sur la Linha Vermelha : le site de l'aéroport propose un estimateur « Tempo estimado até o Galeão »." },

    { type: "h3", text: "Taxi officiel au comptoir : comment ça marche" },
    { type: "p", text: "Au Terminal 2, niveau 0 (arrivées), deux types de taxis vous attendent, d'après riogaleao.com :" },
    { type: "ul", items: [
      "<strong>Taxis « comuns »</strong> (jaunes) : porte A, près des arrivées domestiques. Le prix suit le compteur.",
      "<strong>Taxis « executivos »</strong> : porte B. Les tarifs suivent une table réglementée par la mairie, publiée en PDF sur le site de l'aéroport ; les compagnies ont leurs comptoirs au même niveau.",
    ]},
    { type: "p", text: "Vous pouvez aussi commander un taxi depuis TAXI.RIO, l'application officielle de la mairie (Prefeitura) : selon le mode de course et de paiement, les remises peuvent aller jusqu'à 40 %." },
    { type: "aeviter", title: "À éviter", text: "Deux règles du ministère des Affaires étrangères : refusez les chauffeurs qui vous abordent dans le hall (le « racolage ») et passez par une compagnie officielle ; au moment de payer, vérifiez le montant affiché sur le terminal de paiement avant de valider." },

    { type: "h3", text: "Bus et transports en commun : pour qui c'est adapté" },
    { type: "p", text: "Le bus est la solution la moins chère, mais avec des correspondances. Elle convient si vous voyagez léger, de jour, et sans être pressé." },
    { type: "ul", items: [
      "<strong>Bus spécial Galeão × Terminal Gentileza</strong> (Mobi-Rio) : départ au Terminal 2, niveau des arrivées, 15,00 R$ selon riogaleao.com. Au Terminal Gentileza, prenez le VLT (tramway) ligne 1 vers Santos Dumont, puis le métro à Cinelândia ou Carioca vers la Zona Sul.",
      "<strong>BRT Transcarioca</strong> (ligne « parador ») : de 4 h à minuit tous les jours. Il s'arrête à Vicente de Carvalho, où vous pouvez prendre la ligne 2 du métro. Le trajet vers la Zona Sul est long : nous le réservons aux petits budgets.",
    ]},
    { type: "p", text: "Tarifs indicatifs : VLT 5,00 R$ (site officiel du VLT Carioca) et métro 7,90 R$ par trajet, tarif unique quelle que soit la distance, payable par carte sans contact. Pour le VLT, vérifiez les moyens de paiement acceptés sur le site officiel du VLT Carioca avant votre trajet." },

    { type: "h3", text: "Le transfert privé : l'option sans stress" },
    { type: "p", text: "Vous arrivez de nuit, en famille, avec de gros bagages, ou c'est votre premier voyage au Brésil ? Un chauffeur qui vous attend à la sortie avec votre nom, c'est l'assurance de ne rien avoir à gérer après le vol. Réservez-le avant le départ, avec le numéro de vol, pour que le chauffeur suive un éventuel retard." },
    { type: "conseil", title: "Le conseil Jeitinho", text: "C'est le service que propose JEITINHO : accueil à Galeão ou Santos Dumont, chauffeur qui parle votre langue, véhicule climatisé jusqu'à votre logement, suivi du vol (tarif sur demande)." },

    { type: "h2", text: "Rejoindre la Zona Sul depuis Santos Dumont" },
    { type: "p", text: "Depuis Santos Dumont, tout est plus court." },
    { type: "ul", items: [
      "<strong>VLT + métro</strong> : la station de VLT Santos Dumont est le départ des lignes 1 (bleue) et 3 (jaune). Le VLT circule tous les jours de 5 h à 23 h et coûte 5,00 R$ (site officiel du VLT Carioca, consulté le 02/12/2026). Descendez à Cinelândia ou Carioca, puis prenez la ligne 1 du métro vers Botafogo, Copacabana ou Ipanema.",
      "<strong>Uber ou taxi</strong> : le trajet vers Copacabana passe par l'Aterro do Flamengo, l'un des plus beaux de la ville.",
    ]},
    { type: "p", text: "Pour tous les modes de transport en ville, lisez notre guide <a href=\"/blog/se-deplacer-a-rio\">Se déplacer à Rio : Uber, métro, taxi et mise à disposition</a>." },

    { type: "h2", text: "Vous venez vous installer à Rio ? Les premiers jours" },
    { type: "p", text: "Expatriés, stagiaires, étudiants, nomades : votre arrivée ressemble à celle d'un voyageur, avec quelques différences qui comptent dès l'aéroport." },
    { type: "ul", items: [
      "<strong>Le bon statut avant d'embarquer.</strong> L'exemption de visa ne couvre que les séjours de moins de 90 jours (90 jours sur 180, sans renouvellement). Pour un séjour plus long, un stage ou un emploi, il vous faut le visa adapté, obtenu avant le départ auprès des autorités consulaires brésiliennes.",
      "<strong>Vos bagages décident du trajet.</strong> Avec deux grosses valises ou plus, oubliez le bus et ses correspondances : taxi exécutif, VTC grand format ou transfert réservé.",
      "<strong>Un premier logement pour quelques semaines.</strong> Réservez un logement temporaire dans le quartier où vous comptez vivre, puis cherchez sur place. Notre comparatif <a href=\"/blog/ou-loger-a-rio-comparatif-quartiers\">Où loger à Rio, quartier par quartier</a> vous aide à choisir.",
      "<strong>Les démarches qui suivent.</strong> Numéro de téléphone local, compte bancaire, PIX : la plupart passent par le CPF, le numéro fiscal brésilien. Depuis l'étranger, un ressortissant étranger le demande auprès d'un consulat du Brésil, sur rendez-vous, et le service est gratuit (voir la page « Inscrever no CPF no exterior » sur <a href=\"https://www.gov.br/pt-br/servicos/inscrever-no-cpf-no-exterior\" target=\"_blank\" rel=\"noopener\">gov.br</a>).",
    ]},

    { type: "h2", text: "Les erreurs à éviter à l'arrivée" },
    { type: "ul", items: [
      "<strong>Suivre un chauffeur qui vous aborde dans le hall.</strong> Passez par l'appli ou un comptoir officiel.",
      "<strong>Garder le téléphone à la main dans la rue.</strong> Le ministère des Affaires étrangères note que beaucoup de vols à l'arraché ont lieu pendant qu'on prend une photo ou qu'on commande une course : commandez depuis l'intérieur, puis rangez-le.",
      "<strong>Payer sans regarder le montant.</strong> Vérifiez le terminal de paiement avant de valider.",
      "<strong>Changer beaucoup d'argent à l'aéroport.</strong> Vous n'en avez pas besoin pour rejoindre votre logement : la carte suffit.",
      "<strong>Ranger ses objets de valeur dans le sac à dos.</strong> Préférez une pochette sous les vêtements, comme le conseille le ministère.",
    ]},
    { type: "p", text: "Pour la suite du séjour : <a href=\"/blog/securite-a-rio-ce-qu-il-faut-savoir\">Sécurité à Rio : ce qu'il faut vraiment savoir avant de partir</a>." },

    { type: "faq", items: [
      { q: "J'arrive de nuit : que faire ?", a: "Restez dans le terminal jusqu'à ce que votre course soit confirmée, prenez un Uber au point officiel ou un taxi au comptoir, ou réservez un transfert à l'avance. Évitez le bus de nuit avec des bagages : le BRT s'arrête à minuit. Bon à savoir : depuis la règle de la Banque centrale rappelée par le ministère, les virements PIX sont plafonnés à 1 000 R$ entre 20 h et 6 h." },
      { q: "Combien de temps entre l'atterrissage et mon logement ?", a: "Comptez le temps des formalités et des bagages, puis le trajet, qui dépend surtout de l'heure et du trafic. Prévoyez large si vous avez un rendez-vous le jour de l'arrivée." },
      { q: "J'arrive avec des enfants : quelle option choisir ?", a: "Un taxi exécutif ou un transfert réservé : pas de correspondance et de la place pour les bagages. Si vous avez besoin d'un siège enfant, demandez à la réservation s'il peut être fourni." },
    ]},

    { type: "h2", text: "Arriver l'esprit léger" },
    { type: "p", text: "Vous voulez sortir de l'avion sans rien avoir à gérer ? Réservez votre <a href=\"https://jeitinho.fr/services/transferts\">transfert aéroport JEITINHO</a> : un chauffeur vous attend à Galeão ou Santos Dumont et vous dépose à votre porte, que vous veniez pour les vacances ou pour vous installer. Et pour tout préparer avant le départ, <a href=\"https://jeitinho.fr/manuel?ref=blog\">le Manuel JEITINHO</a> vous accompagne." },

    { type: "p", text: "<em>Sources (consultées le 02/12/2026) : ministère de l'Europe et des Affaires étrangères, Conseils aux voyageurs Brésil, pages « Entrée / séjour » et « Sécurité » (mises à jour le 15/09/2026) ; RIOgaleão, rubriques « Táxis e aplicativos », « Ônibus » et « BRT » ; VLT Carioca, tarif et horaires ; gov.br, « Inscrever no CPF no exterior » (consulté le 12/12/2026) ; Manuel JEITINHO.</em>" },
  ],
};
