/**
 * Configuration centrale du site "Le Mois Du Pneu".
 *
 * Toutes les informations de l'entreprise (coordonnées, horaires, réseaux sociaux…)
 * sont centralisées ici. Modifiez ce fichier pour personnaliser le site — vous n'avez
 * pas besoin de toucher aux composants pour changer une adresse ou un horaire.
 */

export type DayHours = { open: string; close: string } | null;

export interface OpeningHours {
  lundi: DayHours;
  mardi: DayHours;
  mercredi: DayHours;
  jeudi: DayHours;
  vendredi: DayHours;
  samedi: DayHours;
  dimanche: DayHours;
}

export const siteConfig = {
  // --- Identité ---
  name: 'Le Mois Du Pneu',
  tagline: 'Vos pneus au meilleur prix, montés par des experts',
  description:
    "Le Mois Du Pneu est votre spécialiste pneumatique : montage, équilibrage, géométrie et vente de pneus toutes marques. Devis gratuit, intervention rapide.",
  locale: 'fr-FR',
  lang: 'fr',

  // --- Coordonnées ---
  phone: '01 23 45 67 89',
  phoneHref: '+33123456789',
  email: 'contact@lemoisdupneu.fr',
  address: {
    street: '12 avenue des Garagistes',
    postalCode: '75000',
    city: 'Paris',
    country: 'France',
    // Coordonnées GPS approximatives — à remplacer par les vôtres (clic droit sur
    // Google Maps > "Plus d'infos sur cet endroit" pour obtenir la latitude/longitude).
    lat: 48.8566,
    lng: 2.3522,
  },

  // --- Réseaux sociaux (laissez vide '' pour masquer un lien) ---
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
  },

  // --- Horaires d'ouverture (heure locale du magasin, format 24h "HH:MM") ---
  // Mettez `null` pour un jour fermé.
  hours: {
    lundi: { open: '08:00', close: '19:00' },
    mardi: { open: '08:00', close: '19:00' },
    mercredi: { open: '08:00', close: '19:00' },
    jeudi: { open: '08:00', close: '19:00' },
    vendredi: { open: '08:00', close: '19:00' },
    samedi: { open: '08:00', close: '17:00' },
    dimanche: null,
  } satisfies OpeningHours,

  // Fuseau horaire du commerce (utilisé pour calculer le statut Ouvert/Fermé
  // indépendamment du fuseau horaire du visiteur).
  timezone: 'Europe/Paris',

  // --- Carte ---
  // URL d'intégration Google Maps générée automatiquement depuis l'adresse ci-dessus
  // (aucune clé API requise). Vous pouvez la remplacer par une URL "Partager > Intégrer
  // une carte" copiée depuis Google Maps pour un rendu plus précis.
  get mapEmbedUrl() {
    const query = `${this.address.street}, ${this.address.postalCode} ${this.address.city}, ${this.address.country}`;
    return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  },
  get mapDirectionsUrl() {
    const query = `${this.address.street}, ${this.address.postalCode} ${this.address.city}, ${this.address.country}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
  },

  // --- Formulaire de contact (Netlify Forms) ---
  netlifyFormName: 'contact',

  // --- SEO / réseaux ---
  ogImage: '/og-image.jpg',
} as const;

export type SiteConfig = typeof siteConfig;
