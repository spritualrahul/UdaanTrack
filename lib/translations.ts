export type Language = "en" | "hi";

interface TranslationStrings {
  // Navbar
  track: string;
  prices: string;
  hotels: string;

  // Hero
  heroTitle: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  trackByPnr: string;
  byRoute: string;
  enterPnr: string;
  pnrPlaceholder: string;
  selectAirline: string;
  anyAirline: string;
  from: string;
  to: string;
  date: string;
  checkStatus: string;
  searching: string;

  // Flight Result
  onTime: string;
  delayed: string;
  enRoute: string;
  landed: string;
  cancelled: string;
  scheduled: string;
  dueTo: string;

  // Flight Globe / Tracker
  liveFlightPath: string;
  remaining: string;
  flightComplete: string;
  feet: string;
  knots: string;
  heading: string;
  arrival: string;

  // Flight Details
  flightDetails: string;
  departure: string;
  arrivalLabel: string;
  scheduledLabel: string;
  actualLabel: string;
  estimatedLabel: string;
  arrivesIn: string;
  aircraft: string;
  duration: string;
  distance: string;
  registration: string;
  aircraftAge: string;
  airline: string;

  // Prices
  comparePrices: string;
  bestDealFound: string;
  youSave: string;
  bookNow: string;
  bookingSite: string;
  price: string;
  savings: string;
  action: string;
  book: string;
  international: string;
  lastUpdated: string;

  // Hotels
  hotelsIn: string;
  bestDeals: string;
  viewDeal: string;
  perNight: string;
  reviews: string;
  affiliateNote: string;

  // Footer
  tagline: string;
  madeIn: string;
  quickLinks: string;
  weSupport: string;
  copyright: string;
  disclaimer: string;
}

const en: TranslationStrings = {
  track: "Track",
  prices: "Prices",
  hotels: "Hotels",

  heroTitle: "Track Your ",
  heroTitleHighlight: "Flight",
  heroSubtitle: "Enter PNR or choose your route — we'll show you everything in real time",
  trackByPnr: "🔖 Track by PNR",
  byRoute: "🗺️ By Route",
  enterPnr: "Enter your PNR number",
  pnrPlaceholder: "e.g. 6EKXYZ, AIABCD...",
  selectAirline: "Select Airline (optional)",
  anyAirline: "Any airline",
  from: "From",
  to: "To",
  date: "Date",
  checkStatus: "Check Flight Status 🛫",
  searching: "Searching...",

  onTime: "On Time",
  delayed: "Delayed",
  enRoute: "En Route",
  landed: "Landed",
  cancelled: "Cancelled",
  scheduled: "Scheduled",
  dueTo: "Due to",

  liveFlightPath: "✈️ Live Flight Path",
  remaining: "remaining",
  flightComplete: "Flight is {progress}% complete",
  feet: "feet",
  knots: "knots",
  heading: "heading",
  arrival: "arrival",

  flightDetails: "🛫 Flight Details",
  departure: "Departure",
  arrivalLabel: "Arrival",
  scheduledLabel: "Scheduled",
  actualLabel: "Actual",
  estimatedLabel: "Estimated",
  arrivesIn: "Arrives in",
  aircraft: "Aircraft",
  duration: "Duration",
  distance: "Distance",
  registration: "Registration",
  aircraftAge: "Aircraft Age",
  airline: "Airline",

  comparePrices: "💰 Compare Flight Prices",
  bestDealFound: "🥇 Best Deal Found!",
  youSave: "You save {amount} vs most expensive",
  bookNow: "Book Now",
  bookingSite: "Booking Site",
  price: "Price",
  savings: "Savings",
  action: "Action",
  book: "Book →",
  international: "International",
  lastUpdated: "Last updated: just now",

  hotelsIn: "🏨 Hotels in {city}",
  bestDeals: "Best deals for Indian travelers",
  viewDeal: "View Deal →",
  perNight: "/night",
  reviews: "reviews",
  affiliateNote: "* UdaanTrack may earn a small commission when you book through our links — at absolutely no extra cost to you 🙏",

  tagline: "Track every उड़ान with love ✈️🇮🇳",
  madeIn: "Made with ❤️ in India",
  quickLinks: "Quick Links",
  weSupport: "We Support",
  copyright: "© 2025 UdaanTrack. Not affiliated with any airline or booking platform.",
  disclaimer: "Prices shown are indicative. Always verify on booking site before purchase.",
};

const hi: TranslationStrings = {
  track: "ट्रैक",
  prices: "किराया",
  hotels: "होटल",

  heroTitle: "अपनी ",
  heroTitleHighlight: "उड़ान ट्रैक करें",
  heroSubtitle: "PNR दर्ज करें या अपना रूट चुनें — हम आपको सब कुछ रीयल टाइम में दिखाएंगे",
  trackByPnr: "🔖 PNR से ट्रैक",
  byRoute: "🗺️ रूट से",
  enterPnr: "अपना PNR नंबर दर्ज करें",
  pnrPlaceholder: "जैसे 6EKXYZ, AIABCD...",
  selectAirline: "एयरलाइन चुनें (वैकल्पिक)",
  anyAirline: "कोई भी एयरलाइन",
  from: "कहाँ से",
  to: "कहाँ तक",
  date: "तारीख",
  checkStatus: "फ्लाइट स्टेटस चेक करें 🛫",
  searching: "खोज रहे हैं...",

  onTime: "समय पर",
  delayed: "विलंबित",
  enRoute: "रास्ते में",
  landed: "उतर गया",
  cancelled: "रद्द",
  scheduled: "अनुसूचित",
  dueTo: "कारण",

  liveFlightPath: "✈️ लाइव उड़ान पथ",
  remaining: "शेष",
  flightComplete: "उड़ान {progress}% पूर्ण",
  feet: "फीट",
  knots: "नॉट्स",
  heading: "दिशा",
  arrival: "आगमन",

  flightDetails: "🛫 उड़ान विवरण",
  departure: "प्रस्थान",
  arrivalLabel: "आगमन",
  scheduledLabel: "अनुसूचित",
  actualLabel: "वास्तविक",
  estimatedLabel: "अनुमानित",
  arrivesIn: "में पहुँचेगा",
  aircraft: "विमान",
  duration: "अवधि",
  distance: "दूरी",
  registration: "पंजीकरण",
  aircraftAge: "विमान आयु",
  airline: "एयरलाइन",

  comparePrices: "💰 उड़ान किराया तुलना",
  bestDealFound: "🥇 सबसे अच्छा सौदा!",
  youSave: "आप {amount} बचाते हैं",
  bookNow: "अभी बुक करें",
  bookingSite: "बुकिंग साइट",
  price: "कीमत",
  savings: "बचत",
  action: "कार्रवाई",
  book: "बुक →",
  international: "अंतर्राष्ट्रीय",
  lastUpdated: "अभी अपडेट किया गया",

  hotelsIn: "🏨 {city} में होटल",
  bestDeals: "भारतीय यात्रियों के लिए सर्वोत्तम",
  viewDeal: "डील देखें →",
  perNight: "/रात",
  reviews: "समीक्षाएं",
  affiliateNote: "* UdaanTrack को आपके बुकिंग से एक छोटा कमीशन मिल सकता है — आपको कोई अतिरिक्त लागत नहीं 🙏",

  tagline: "हर उड़ान को प्यार से ट्रैक करें ✈️🇮🇳",
  madeIn: "❤️ से भारत में बनाया गया",
  quickLinks: "त्वरित लिंक",
  weSupport: "हम सपोर्ट करते हैं",
  copyright: "© 2025 UdaanTrack. किसी भी एयरलाइन या बुकिंग प्लेटफॉर्म से संबद्ध नहीं।",
  disclaimer: "दिखाई गई कीमतें सांकेतिक हैं। खरीदने से पहले बुकिंग साइट पर सत्यापित करें।",
};

const translations: Record<Language, TranslationStrings> = { en, hi };

export function useTranslation(lang: Language) {
  return translations[lang];
}

export type { TranslationStrings };
