import {
  Compass,
  Landmark,
  Sprout,
  HardHat,
  GraduationCap,
  SprayCan,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "Agri-Topo Services SARL",
  short: "ATS",
  tagline: "Lire la terre, semer l’avenir",
  baseline: "Une entreprise au service du développement durable",
  headOffice: "Abidjan – Yopougon Ananeraie",
  agency: {
    city: "Yamoussoukro",
    address: "Morofé, à 600 m après le Carrefour Radar, route de l’aéroport",
  },
  phones: [
    { label: "07 57 23 21 94", tel: "+2250757232194" },
    { label: "07 07 64 10 43", tel: "+2250707641043" },
    { label: "07 47 08 08 97", tel: "+2250747080897" },
  ],
  email: "agritoposervices@gmail.com",
  whatsapp: "2250757232194",
  zones: [
    "Abidjan",
    "Yamoussoukro",
    "Bouaflé",
    "Sinfra",
    "Grand-Bassam",
    "Bonoua",
    "Grand-Lahou",
    "Bouna",
  ],
  legal: {
    rccm: "CI-ABJ-03-2025-B13-10977",
    ncc: "2506522 A",
  },
  values: ["Professionnalisme", "Expertise", "Engagement"],
  mapEmbed:
    "https://www.google.com/maps?q=Carrefour+Radar,+Yamoussoukro,+C%C3%B4te+d%27Ivoire&z=14&output=embed",
};

/**
 * 
 * @param text 
 * @returns 
 */

export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const defaultWaMessage =
  "Bonjour Agri-Topo Services, je souhaite obtenir un devis pour mon projet.";

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/temoignages", label: "Témoignages" },
  { href: "/contact", label: "Contact" },
];

export const strengths = [
  {
    title: "Une équipe professionnelle",
    text: "Des techniciens expérimentés, présents sur le terrain à chaque étape.",
  },
  {
    title: "Des prestations de qualité",
    text: "Matériel de précision : GPS / GNSS RTK, station totale et drone.",
  },
  {
    title: "Des solutions adaptées",
    text: "Chaque projet est étudié selon votre terrain, vos besoins et votre budget.",
  },
  {
    title: "Un accompagnement personnalisé",
    text: "Un interlocuteur unique, de la première visite jusqu’à la remise des documents.",
  },
];

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: LucideIcon;
  image: string;
  badge?: string;
  excerpt: string;
  intro: string;
  prestations: string[];
  forWho: string[];
};

export const services: Service[] = [
  {
    slug: "topographie-geomatique",
    number: "01",
    title: "Topographie & Géomatique",
    icon: Compass,
    image: "/images/services/topographie.jpg",
    badge: "Cœur de métier",
    excerpt:
      "Levés, bornage, lotissement et implantation : la mesure précise de vos terrains et de vos ouvrages.",
    intro:
      "La topographie est notre cœur de métier. Équipés de GPS / GNSS RTK, de stations totales et de drones, nos techniciens mesurent, délimitent et cartographient vos terrains pour sécuriser vos propriétés et lancer vos projets sur des bases fiables.",
    prestations: [
      "Levés topographiques (terrain, bâtiment, voirie)",
      "Bornage et délimitation de parcelles",
      "Lotissement et morcellement",
      "Implantation de bâtiments, routes et ouvrages",
      "Suivi topographique de chantier",
      "Cartographie, plan de masse, plan parcellaire",
      "Géoréférencement, GPS / GNSS RTK, drone",
    ],
    forWho: ["Propriétaires fonciers", "Promoteurs immobiliers", "Entreprises du BTP", "Collectivités"],
  },
  {
    slug: "foncier",
    number: "02",
    title: "Foncier",
    icon: Landmark,
    image: "/images/services/foncier.jpg",
    excerpt:
      "ACD, titre foncier, dossiers villageois et médiation : nous sécurisons vos droits sur la terre.",
    intro:
      "Sécuriser un terrain demande rigueur et connaissance des procédures. Nous vous accompagnons dans la constitution de vos dossiers fonciers, la régularisation de terrains villageois et la concertation entre les parties prenantes.",
    prestations: [
      "Constitution de dossier ACD / Titre foncier",
      "Attestation villageoise, dossier villageois",
      "Régularisation de terrains villageois",
      "Médiation foncière, réunion de concertation des parties prenantes",
      "Vente immobilière et gestion de documentation foncière",
    ],
    forWho: ["Particuliers", "Familles et communautés", "Investisseurs", "Acquéreurs de terrains"],
  },
  {
    slug: "agriculture",
    number: "03",
    title: "Agriculture",
    icon: Sprout,
    image: "/images/services/agriculture.jpg",
    excerpt:
      "Aménagement de parcelles, étude de sol, suivi de cultures et élevage : valorisez vos terres.",
    intro:
      "De l’étude du sol à la commercialisation, nous accompagnons producteurs et investisseurs agricoles pour aménager leurs parcelles, conduire leurs cultures et développer des activités agro-pastorales durables.",
    prestations: [
      "Aménagement de parcelles agricoles",
      "Étude de sol, délimitation de plantations",
      "Suivi de cultures, conseil agricole",
      "Plantation, entretien, commercialisation de produits agricoles",
      "Élevage et activités agro-pastorales",
    ],
    forWho: ["Producteurs", "Coopératives", "Investisseurs agricoles", "Projets de développement"],
  },
  {
    slug: "btp-etudes-realisations",
    number: "04",
    title: "BTP – Études & Réalisations",
    icon: HardHat,
    image: "/images/services/btp.jpg",
    excerpt:
      "Études VRD, suivi-contrôle de chantier, ouverture de voies et réseaux : du plan à l’ouvrage.",
    intro:
      "Nous intervenons sur vos projets d’infrastructures, des études préalables jusqu’au suivi des travaux : voiries, réseaux, ouverture de voies, implantation de poteaux électriques et adduction d’eau.",
    prestations: [
      "Études VRD (Voirie et Réseaux Divers)",
      "Études d’impact, levés pour projets",
      "Suivi-contrôle de chantier",
      "Génie civil, ouverture de voies et reprofilage",
      "Implantation de poteaux électriques et adduction d’eau",
    ],
    forWho: ["Lotisseurs", "Entreprises de travaux", "Collectivités", "Maîtres d’ouvrage"],
  },
  {
    slug: "services-divers",
    number: "05",
    title: "Formation & Services divers",
    icon: GraduationCap,
    image: "/images/services/services-divers.jpg",
    excerpt:
      "Formation en topographie / GPS, location de matériel et assistance technique.",
    intro:
      "Nous partageons notre savoir-faire : formations pratiques en topographie et GPS, location de matériel topographique et assistance technique pour vos équipes et vos projets.",
    prestations: [
      "Formation professionnelle en topographie / GPS",
      "Location de matériel topographique (GPS, station totale, drone)",
      "Conseil, assistance technique et commerce général",
    ],
    forWho: ["Étudiants et jeunes diplômés", "Techniciens", "Bureaux d’études", "Entreprises"],
  },
  {
    slug: "traitement-phytosanitaire",
    number: "06",
    title: "Traitement phytosanitaire",
    icon: SprayCan,
    image: "/images/services/phytosanitaire.jpg",
    excerpt:
      "Protection des cultures, désinsectisation, désherbage et conseil sur les intrants.",
    intro:
      "Protéger vos cultures, c’est protéger vos récoltes. Nous assurons le traitement phytosanitaire de vos plantations et l’assainissement de vos espaces, avec une application sécurisée et raisonnée des produits.",
    prestations: [
      "Protection et traitement phytosanitaire des cultures et plantations",
      "Désinsectisation, désherbage et assainissement d’espaces",
      "Conseil et application sécurisée des intrants phytosanitaires",
    ],
    forWho: ["Planteurs", "Exploitations agricoles", "Entreprises et sites industriels", "Résidences"],
  },
];

export const realisations = [
  {
    image: "/images/realisations/tournee-3.jpg",
    title: "Levé planimétrique – barrage de Djénédoufla",
    text: "Agents techniques ATS en pleine levée planimétrique du projet de construction du barrage hydro-agricole de Djénédoufla.",
    tag: "Topographie",
  },
  {
    image: "/images/realisations/tournee-2.jpg",
    title: "Rencontre d’échange – Djénédoufla",
    text: "Rencontre d’échange dans le cadre de la construction du barrage hydro-agricole de Djénédoufla.",
    tag: "Concertation",
  },
  {
    image: "/images/realisations/tournee-4.jpg",
    title: "Lancement – barrage de Zaguiéta",
    text: "Visite de terrain dans le cadre du lancement de la construction du barrage hydro-agricole de Zaguiéta.",
    tag: "Visite de terrain",
  },
  {
    image: "/images/realisations/tournee-1.jpg",
    title: "Séance de travail avec les partenaires",
    text: "Réunion avec les autorités administratives et les partenaires du projet.",
    tag: "Partenariat",
  },
  {
    image: "/images/realisations/tournee-5.jpg",
    title: "Sécurisation de terres à Bouaflé",
    text: "Concertation familiale pour un projet de sécurisation de terres agricoles à Bouaflé.",
    tag: "Foncier",
  },
  {
    image: "/images/realisations/tournee-6.jpg",
    title: "Agriculture durable à Tofla",
    text: "Visite de terrain pour l’aménagement et le suivi d’un projet d’agriculture durable à Tofla (s/p de Bonon).",
    tag: "Agriculture",
  },
];

// Témoignages fictifs pour la démo : à remplacer par de vrais avis clients avant la mise en ligne.
export const testimonials = [
  {
    name: "Konan A.",
    role: "Propriétaire de terrain · Yamoussoukro",
    service: "Bornage",
    text: "Bornage de mon terrain réalisé rapidement et avec beaucoup de sérieux. Les explications étaient claires et le plan livré dans les délais.",
  },
  {
    name: "Mariam T.",
    role: "Promotrice immobilière · Abidjan",
    service: "Lotissement",
    text: "Ils ont géré notre lotissement de A à Z : morcellement, implantation et ouverture des voies. Une équipe disponible et vraiment professionnelle.",
  },
  {
    name: "Yao B.",
    role: "Planteur · Bouaflé",
    service: "Agriculture",
    text: "Un accompagnement précieux pour l’aménagement de ma plantation, de l’étude du sol jusqu’au traitement phytosanitaire.",
  },
  {
    name: "Famille Kouamé",
    role: "Sinfra",
    service: "Foncier",
    text: "La médiation organisée par ATS a permis de réunir toute la famille et d’avancer sereinement vers la régularisation de nos terres.",
  },
  {
    name: "Ibrahim S.",
    role: "Technicien géomètre",
    service: "Formation",
    text: "Formation GPS très pratique, directement sur le terrain. J’ai pu être opérationnel tout de suite sur mes chantiers.",
  },
  {
    name: "Entreprise BTP partenaire",
    role: "Grand-Bassam",
    service: "Implantation",
    text: "Implantation et suivi topographique de chantier impeccables. Des relevés fiables qui nous ont fait gagner du temps.",
  },
];
