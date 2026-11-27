// Everything on the site that has to be real: fill it in and the matching section appears.
// An empty list (or null) keeps that section hidden.
//
// The people, startups, numbers and news below are EXAMPLES for a demonstration site
// (`demo: true` shows a notice saying so). Replace them with the organization's real content
// and set `demo` to false.
export const site = {
  name: "Cité du Numérique",
  url: "https://cite-du-numerique.vercel.app",
  demo: true,

  foundedYear: 2021,

  stats: [
    { value: "120+", label: "startups accompagnées" },
    { value: "35", label: "mentors et experts" },
    { value: "6", label: "services sur place" },
  ],

  // "Programmes" page
  programs: [
    {
      name: "Pré-incubation",
      duration: "3 mois",
      audience: "Pour les porteurs d'une idée.",
      points: ["Ateliers pour valider l'idée", "Entretiens avec de vrais clients", "Un mentor qui suit le projet"],
    },
    {
      name: "Incubation",
      duration: "6 mois",
      audience: "Pour les projets qui ont un premier produit.",
      points: [
        "Construction du produit et du business plan",
        "Accès aux services de la Cité",
        "Un point chaque semaine avec votre mentor",
      ],
    },
    {
      name: "Accélération",
      duration: "4 mois",
      audience: "Pour les startups qui vendent déjà.",
      points: ["Préparation à la levée de fonds", "Mises en relation avec nos partenaires", "Demo Day devant des investisseurs"],
    },
  ],

  // "Services" page and home page list (titles come from the original site)
  services: [
    { title: "Création de site web", text: "Un site clair pour présenter votre projet, prêt à recevoir vos premiers clients." },
    { title: "Design professionnel", text: "Logo, charte graphique et supports : une identité cohérente dès le départ." },
    {
      title: "Étude de marché approfondie",
      text: "On vérifie la taille du marché, vos concurrents et ce que vos clients sont prêts à payer.",
    },
    {
      title: "Lounge café & espace événementiel",
      text: "Un lieu pour travailler, rencontrer d'autres fondateurs et organiser vos événements.",
    },
    {
      title: "Studios pour podcasts & clips",
      text: "Des studios équipés pour enregistrer un podcast, une interview ou une vidéo de présentation.",
    },
    { title: "Domiciliation d'entreprise", text: "Une adresse professionnelle pour créer votre société et recevoir votre courrier." },
  ],

  // "Entreprises" page
  partnerBenefits: [
    { title: "Repérer des solutions tôt", text: "Découvrez des produits nouveaux avant qu'ils arrivent sur le marché." },
    { title: "Lancer des projets pilotes", text: "Testez une idée avec une équipe motivée, sur un périmètre limité." },
    { title: "Rencontrer les startups", text: "Venez au Demo Day et aux ateliers, et choisissez avec qui travailler." },
  ],

  partners: [
    { name: "Argana Labs", logo: "/images/partners/argana-labs.svg" },
    { name: "Nakhla Studio", logo: "/images/partners/nakhla-studio.svg" },
    { name: "Souk Connect", logo: "/images/partners/souk-connect.svg" },
    { name: "Bahia Tech", logo: "/images/partners/bahia-tech.svg" },
    { name: "Oasis Capital", logo: "/images/partners/oasis-capital.svg" },
    { name: "Medina Fresh", logo: "/images/partners/medina-fresh.svg" },
  ],

  testimonials: [
    {
      name: "Yasmine El Idrissi",
      role: "Fondatrice",
      company: "Argana Labs",
      quote:
        "On est arrivés avec une idée et un tableur. Six mois plus tard, on avait un produit en ligne et nos dix premiers clients.",
    },
    {
      name: "Karim Benjelloun",
      role: "CEO",
      company: "Souk Connect",
      quote:
        "Les points hebdomadaires avec notre mentor nous ont évité deux mauvaises décisions. Rien que pour ça, ça valait le coup.",
    },
    {
      name: "Salma Ait Ouahmane",
      role: "Cofondatrice",
      company: "Medina Fresh",
      quote:
        "L'étude de marché nous a montré que notre première cible n'était pas la bonne. On a changé de cap avant de dépenser notre budget.",
    },
    {
      name: "Omar Tazi",
      role: "Fondateur",
      company: "Nakhla Studio",
      quote:
        "Le studio podcast et l'espace événementiel sur place, c'est pratique : on a enregistré notre première série sans louer de matériel.",
    },
    {
      name: "Imane Lahlou",
      role: "Fondatrice",
      company: "Bahia Tech",
      quote:
        "J'ai présenté mon projet trois fois en atelier avant le Demo Day. À la quatrième, devant les investisseurs, je n'avais plus le trac.",
    },
    {
      name: "Reda Benkirane",
      role: "CTO",
      company: "Oasis Capital",
      quote:
        "Notre site était prêt en trois semaines, avec un design qu'on aime encore aujourd'hui. On a pu se concentrer sur le produit.",
    },
    {
      name: "Zineb Amrani",
      role: "Cofondatrice",
      company: "Tafilalet Craft",
      quote:
        "La domiciliation nous a donné une adresse professionnelle dès le premier mois. Pour signer avec nos premiers fournisseurs, ça a compté.",
    },
    {
      name: "Hamza Ouazzani",
      role: "Fondateur",
      company: "Atlas Ride",
      quote:
        "Ce que je retiens, c'est le réseau. Les autres startups de la promo m'ont donné autant de bons conseils que les mentors.",
    },
    {
      name: "Leila Mansouri",
      role: "CEO",
      company: "Dar Data",
      quote:
        "On a eu des retours francs sur notre business plan. Pas toujours agréables à entendre, mais on a levé nos premiers fonds grâce à ça.",
    },
  ],

  news: [
    {
      title: "Demo Day : 12 startups sur scène",
      text: "Les startups de la promotion présentent leur projet devant des investisseurs et des partenaires.",
      image: "/images/news-1.webp",
    },
    {
      title: "Atelier : valider son idée en 30 jours",
      text: "Une méthode simple pour tester son idée auprès de vrais clients avant de construire.",
      image: "/images/news-2.webp",
    },
  ],

  team: [
    { name: "Nadia Berrada", role: "Directrice des programmes" },
    { name: "Youssef Alami", role: "Mentor produit" },
    { name: "Hind Chraibi", role: "Responsable partenariats" },
    { name: "Mehdi Fassi", role: "Coach financement" },
  ],

  contact: {
    email: null, // where the contact form sends — add the real address before going live
    phone: null,
    whatsapp: null, // digits only with country code, e.g. "212600000000"
    address: "Casablanca, Maroc",
  },

  socials: {
    instagram: null,
    facebook: null,
  },
};
