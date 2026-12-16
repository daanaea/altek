// Single source of truth for confirmed business facts (owner-approved).
// Do not add claims here that the owner has not confirmed (see REDESIGN_NOTES.md).

export const SITE = {
  name: "Altek Pro",
  legalName: "Altek Pro LLC",
  phoneDisplay: "(949) 383-6108",
  phoneHref: "tel:+19493836108",
  smsHref: "sms:+19493836108",
  email: "info@altek-pro.com",
  hours: "Mon–Sun, 8 AM – 8 PM",
  region: "Orange County, CA",
  insurance: "General liability insurance: $1M per occurrence / $2M aggregate",
  insuranceShort: "Insured · $1M / $2M general liability",
  yelpUrl: "https://www.yelp.com/biz/altek-pro-irvine",
} as const;

// Ranked by the owner's own job statistics (Stage 3).
export const PRIMARY_CITIES = [
  "Irvine",
  "Lake Forest & Foothill Ranch",
  "Mission Viejo",
  "Laguna Beach",
  "Coto de Caza & Trabuco Canyon",
  "Newport Beach",
  "Laguna Niguel",
  "Costa Mesa",
  "Rancho Santa Margarita",
  "Dana Point",
] as const;

export const OTHER_CITIES = [
  "Tustin",
  "Ladera Ranch",
  "Aliso Viejo",
  "Laguna Hills",
  "San Juan Capistrano",
  "San Clemente",
  "Huntington Beach",
  "Fountain Valley",
  "Santa Ana",
  "Orange",
  "Anaheim",
  "Fullerton",
] as const;
