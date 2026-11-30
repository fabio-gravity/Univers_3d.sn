const SITE = {
  nom: "Univers 3D SN",
  slogan: "Imaginer • Concevoir • Imprimer",
  whatsapp: "221771048324",
  telephone: "+221771048324",
  telephoneAffiche: "77 104 83 24",
  email: "univers3dsn@gmail.com",
  instagram: "univers_3d_sn",
  zone: "Dakar, livraison dans tout le Sénégal",
  formulaire: "univers3dsn@gmail.com",
  cataloguePdf: "catalogue-univers3dsn.pdf",
  googleAnalytics: "",
  metaPixel: "",
  bandeau: {
    texte: "Cadeaux de fin d'année à votre logo",
    devis: "cadeaux d'entreprise de fin d'année"
  }
};

const CATEGORIES = [
  {
    id: "goodies",
    nom: "Goodies personnalisés",
    court: "Goodies",
    icone: "key-round",
    resume: "Porte-clés, supports, aimants, badges : vos objets publicitaires à votre logo.",
    photo: ""
  },
  {
    id: "signaletique",
    nom: "Logos et signalétique 3D",
    court: "Signalétique",
    icone: "signpost",
    resume: "Logos en relief, enseignes, plaques et présentoirs pour vos espaces.",
    photo: ""
  },
  {
    id: "trophees",
    nom: "Trophées et récompenses",
    court: "Trophées",
    icone: "trophy",
    resume: "Trophées, médailles et plaques uniques pour vos cérémonies.",
    photo: ""
  },
  {
    id: "senegal",
    nom: "Créations 100 % Sénégal",
    court: "100 % Sénégal",
    icone: "tree-deciduous",
    resume: "Baobabs, pirogues, monuments : des cadeaux qui racontent le Sénégal.",
    photo: ""
  },
  {
    id: "prototypes",
    nom: "Prototypes et pièces sur mesure",
    court: "Prototypes et pièces",
    icone: "cog",
    resume: "Prototypes, pièces de rechange, maquettes, boîtiers et outillage.",
    photo: ""
  },
  {
    id: "decoration",
    nom: "Décoration",
    court: "Décoration",
    icone: "lamp",
    resume: "Lampes, vases, lithophanes et déco murale à votre image.",
    photo: ""
  }
];

const PRODUITS = [
  { cat: "goodies", nom: "Porte-clés logo", phrase: "Votre marque dans toutes les poches.", ideal: "salons, lancements, cadeaux clients", icone: "key-round", photo: "img/porte-cles-logo.webp" },
  { cat: "goodies", nom: "Porte-cartes de visite", phrase: "Un premier contact qu'on n'oublie pas.", ideal: "équipes commerciales, conférences", icone: "id-card", photo: "" },
  { cat: "goodies", nom: "Support de téléphone", phrase: "Utile chaque jour, visible chaque jour.", ideal: "bureaux, cadeaux d'entreprise", icone: "smartphone", photo: "img/support-telephone.webp" },
  { cat: "goodies", nom: "Organiseur de bureau", phrase: "Votre logo sur le bureau de vos clients.", ideal: "cadeaux de fin d'année, onboarding", icone: "layout-grid", photo: "img/organiseur-bureau.webp" },
  { cat: "goodies", nom: "Décapsuleur", phrase: "Petit prix, grande visibilité.", ideal: "événements, grandes quantités", icone: "beer", photo: "" },
  { cat: "goodies", nom: "Aimants personnalisés", phrase: "Sur le frigo, sur le tableau, partout.", ideal: "opérations de communication", icone: "magnet", photo: "" },
  { cat: "goodies", nom: "Porte-badge", phrase: "Vos équipes identifiées avec style.", ideal: "séminaires, festivals, salons", icone: "id-card-lanyard", photo: "" },
  { cat: "goodies", nom: "Pin's et médaillons", phrase: "La petite touche qui fait équipe.", ideal: "clubs, associations, équipes", icone: "badge", photo: "" },

  { cat: "signaletique", nom: "Logo 3D en relief", phrase: "Votre identité en volume.", ideal: "accueils, stands, boutiques", icone: "hexagon", photo: "" },
  { cat: "signaletique", nom: "Lettres et enseignes 3D", phrase: "Un nom qu'on lit de loin.", ideal: "vitrines, bureaux, événements", icone: "type", photo: "img/lettres-enseignes.webp" },
  { cat: "signaletique", nom: "Plaques de bureau et de porte", phrase: "Chaque bureau, son identité.", ideal: "entreprises, hôtels, écoles", icone: "door-closed", photo: "" },
  { cat: "signaletique", nom: "Chevalets et numéros de table", phrase: "Une salle bien organisée.", ideal: "mariages, galas, restaurants", icone: "hash", photo: "" },
  { cat: "signaletique", nom: "Présentoirs produits", phrase: "Mettez vos produits en scène.", ideal: "boutiques, salons, vitrines", icone: "store", photo: "" },
  { cat: "signaletique", nom: "Supports de menu et de tablette", phrase: "Pratique, propre, à vos couleurs.", ideal: "restaurants, hôtels", icone: "tablet-smartphone", photo: "" },

  { cat: "trophees", nom: "Trophées sur mesure", phrase: "Marquez les esprits le jour J.", ideal: "cérémonies, tournois, concours", icone: "trophy", photo: "" },
  { cat: "trophees", nom: "Médailles", phrase: "Une récompense à porter fièrement.", ideal: "compétitions, challenges", icone: "medal", photo: "" },
  { cat: "trophees", nom: "Plaques de reconnaissance", phrase: "Une reconnaissance qui dure.", ideal: "anniversaires, partenaires", icone: "award", photo: "" },
  { cat: "trophees", nom: "Coupes et podiums", phrase: "Le podium qui fait rêver.", ideal: "écoles, clubs, événements sportifs", icone: "podium", photo: "" },

  { cat: "senegal", nom: "Baobab décoratif", phrase: "L'arbre de vie, en 3D.", ideal: "cadeaux VIP, décoration", icone: "tree-deciduous", photo: "" },
  { cat: "senegal", nom: "Pirogue miniature", phrase: "Le Sénégal sur une étagère.", ideal: "souvenirs, invités étrangers", icone: "sailboat", photo: "" },
  { cat: "senegal", nom: "Maquettes de monuments", phrase: "Dakar en miniature.", ideal: "hôtels, cadeaux protocolaires", icone: "landmark", photo: "" },
  { cat: "senegal", nom: "Cadeaux protocolaires", phrase: "Une attention qui a du sens.", ideal: "délégations, partenaires", icone: "gift", photo: "" },

  { cat: "prototypes", nom: "Prototypes", phrase: "Testez avant de produire.", ideal: "start-ups, bureaux d'études", icone: "drafting-compass", photo: "" },
  { cat: "prototypes", nom: "Pièces sur mesure", phrase: "Introuvable ? On le fabrique.", ideal: "ateliers, usines", icone: "cog", photo: "" },
  { cat: "prototypes", nom: "Pièces de rechange", phrase: "Fini l'attente des importations.", ideal: "maintenance, équipements", icone: "wrench", photo: "" },
  { cat: "prototypes", nom: "Maquettes", phrase: "Montrez votre projet avant de le construire.", ideal: "architectes, promoteurs", icone: "building-2", photo: "img/maquette.webp" },
  { cat: "prototypes", nom: "Boîtiers et supports", phrase: "Protégez et fixez vos équipements.", ideal: "électronique, installations", icone: "cpu", photo: "" },
  { cat: "prototypes", nom: "Gabarits et outillage", phrase: "Gagnez du temps à l'atelier.", ideal: "production, maintenance", icone: "ruler", photo: "" },

  { cat: "decoration", nom: "Figurines et statuettes", phrase: "Vos personnages et mascottes prennent vie.", ideal: "cadeaux, collections, mascottes d'entreprise", icone: "person-standing", photo: "" },
  { cat: "decoration", nom: "Pots de fleurs", phrase: "Du vert avec du style.", ideal: "maisons, bureaux, hôtels", icone: "sprout", photo: "" },
  { cat: "decoration", nom: "Lampes et veilleuses", phrase: "Une lumière qui a du caractère.", ideal: "salons, chambres, restaurants", icone: "lamp", photo: "" },
  { cat: "decoration", nom: "Lithophanes", phrase: "Votre photo révélée par la lumière.", ideal: "cadeaux personnalisés, souvenirs", icone: "image", photo: "" },
  { cat: "decoration", nom: "Vases et jardinières", phrase: "Des formes impossibles à trouver en magasin.", ideal: "décoration, boutiques, événements", icone: "amphora", photo: "" },
  { cat: "decoration", nom: "Porte-bougies", phrase: "Une ambiance, une signature.", ideal: "cadeaux, hôtels, restaurants", icone: "flame", photo: "" },
  { cat: "decoration", nom: "Décoration murale", phrase: "Habillez vos murs à votre image.", ideal: "bureaux, boutiques, maisons", icone: "shapes", photo: "" },
  { cat: "decoration", nom: "Cadres et supports déco", phrase: "Mettez vos souvenirs en valeur.", ideal: "cadeaux, bureaux, réceptions", icone: "frame", photo: "" }
];

const REALISATIONS = [];
