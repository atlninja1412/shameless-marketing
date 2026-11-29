import coffeeImg from "@/assets/gallery-coffee.jpg";
import marathonImg from "@/assets/gallery-marathon.jpg";
import conferenceImg from "@/assets/gallery-conference.jpg";

export type PlacementStatus = "available" | "pending" | "reserved" | "active" | "expired";

export type BodySide = "front" | "back";

export interface DurationOption {
  id: string;
  label: string;
  days: number;
  multiplier: number;
}

export interface PlacementZone {
  id: string;
  name: string;
  side: BodySide;
  dimensions: string;
  basePriceWeekly: number;
  status: PlacementStatus;
  specs: string;
  visibilityNote: string;
  photoAnchor: { xPct: number; yPct: number };
  currentSponsor?: string;
  auctionEligible?: boolean;
  currentBid?: number;
  auctionEndsIn?: string;
}

export interface BookingRecord {
  id: string;
  zoneId: string;
  zoneName: string;
  advertiser: string;
  model: "fixed" | "auction";
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  amount: number;
  status: PlacementStatus;
}

export interface SponsorRecord {
  id: string;
  name: string;
  monogram: string;
  industry: string;
  tier: "current" | "previous";
  zoneName: string;
  period: string;
  summary: string;
  featurePath: "/gallery" | "/";
}

export interface CampaignMediaItem {
  id: string;
  title: string;
  sponsor: string;
  zoneName: string;
  location: string;
  type: "photo" | "video";
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  duration?: string;
  caption: string;
}

export interface AdvertiserApplication {
  id: string;
  company: string;
  contact: string;
  requestedZoneId: string;
  requestedZoneName: string;
  proposedDates: string;
  budget: number;
  model: "fixed" | "auction";
  status: "pending" | "approved" | "rejected";
  notes: string;
}

export const DURATION_OPTIONS: DurationOption[] = [
  { id: "7d", label: "1 Week", days: 7, multiplier: 1 },
  { id: "14d", label: "2 Weeks", days: 14, multiplier: 1.85 },
  { id: "30d", label: "30 Days", days: 30, multiplier: 3.4 },
  { id: "90d", label: "Quarter (90d)", days: 90, multiplier: 8.5 },
];

export const STATUS_META: Record<
  PlacementStatus,
  { label: string; badgeClass: string; dotClass: string; fillVar: string }
> = {
  available: {
    label: "Available",
    badgeClass: "bg-status-available/15 text-status-available border-status-available/30",
    dotClass: "bg-status-available",
    fillVar: "var(--status-available)",
  },
  pending: {
    label: "Pending",
    badgeClass: "bg-status-pending/15 text-status-pending border-status-pending/30",
    dotClass: "bg-status-pending",
    fillVar: "var(--status-pending)",
  },
  reserved: {
    label: "Reserved",
    badgeClass: "bg-status-reserved/15 text-status-reserved border-status-reserved/30",
    dotClass: "bg-status-reserved",
    fillVar: "var(--status-reserved)",
  },
  active: {
    label: "Active",
    badgeClass: "bg-status-active/15 text-status-active border-status-active/30",
    dotClass: "bg-status-active",
    fillVar: "var(--status-active)",
  },
  expired: {
    label: "Expired",
    badgeClass: "bg-status-expired/15 text-status-expired border-status-expired/30",
    dotClass: "bg-status-expired",
    fillVar: "var(--status-expired)",
  },
};

/** Demonstration inventory data — clearly labeled as prototype/mock content in the UI. */
export const MOCK_ZONES: PlacementZone[] = [
  { id: "SM-F01", name: "Forehead", side: "front", dimensions: "12 × 4.5 cm", basePriceWeekly: 4500, status: "available", specs: "Medical-grade matte transfer or custom sweatband. Unavoidable eye-level placement.", visibilityNote: "Prime Flagship — 100% camera & conversation visibility.", photoAnchor: { xPct: 50, yPct: 9 }, auctionEligible: true, currentBid: 5200, auctionEndsIn: "2d 14h" },
  { id: "SM-F02", name: "Face (Cheek)", side: "front", dimensions: "5 × 3 cm", basePriceWeekly: 3200, status: "pending", specs: "Skin-safe temporary decal on right cheekbone. Ideal for bold monograms.", visibilityNote: "High close-up engagement on video calls and press photos.", photoAnchor: { xPct: 54, yPct: 14 }, currentSponsor: "Veloce Espresso (Review)" },
  { id: "SM-F03", name: "Neck", side: "front", dimensions: "7 × 4 cm", basePriceWeekly: 2400, status: "active", specs: "Side-neck emblem transfer visible above any crew or collared shirt.", visibilityNote: "Always visible on stage, podcasts, and street appearances.", photoAnchor: { xPct: 50, yPct: 19 }, currentSponsor: "Kinetix Audio" },
  { id: "SM-F04", name: "Chest", side: "front", dimensions: "26 × 18 cm", basePriceWeekly: 2800, status: "available", specs: "Full-width chest canvas for apparel print or direct body transfer at outdoor events.", visibilityNote: "Largest front-facing billboard area.", photoAnchor: { xPct: 50, yPct: 29 }, auctionEligible: true, currentBid: 3100, auctionEndsIn: "4d 06h" },
  { id: "SM-F05", name: "Abdomen", side: "front", dimensions: "24 × 16 cm", basePriceWeekly: 1600, status: "reserved", specs: "Midriff canvas for beach, gym, and summer run activations.", visibilityNote: "High-impact seasonal and fitness visibility.", photoAnchor: { xPct: 50, yPct: 43 }, currentSponsor: "HydraSalt Co." },
  { id: "SM-F06", name: "Left Upper Arm", side: "front", dimensions: "11 × 9 cm", basePriceWeekly: 1400, status: "active", specs: "Bicep/deltoid transfer visible in short sleeves and athletic wear.", visibilityNote: "Consistent visibility in side-profile shots and city runs.", photoAnchor: { xPct: 28, yPct: 31 }, currentSponsor: "StrideLab" },
  { id: "SM-F07", name: "Right Upper Arm", side: "front", dimensions: "11 × 9 cm", basePriceWeekly: 1400, status: "available", specs: "Dominant-arm deltoid placement for high-motion visibility.", visibilityNote: "Strong visibility when gesturing or holding microphones.", photoAnchor: { xPct: 72, yPct: 31 } },
  { id: "SM-F08", name: "Left Forearm", side: "front", dimensions: "14 × 6 cm", basePriceWeekly: 1200, status: "active", specs: "Inner or outer forearm decal; natural focal point while holding coffee or phones.", visibilityNote: "Top performer for candid lifestyle photography.", photoAnchor: { xPct: 22, yPct: 45 }, currentSponsor: "RoastHaus" },
  { id: "SM-F09", name: "Right Forearm", side: "front", dimensions: "14 × 6 cm", basePriceWeekly: 1200, status: "available", specs: "Handshake-arm placement with high desktop and cafe visibility.", visibilityNote: "Front and center in meetings and product demos.", photoAnchor: { xPct: 78, yPct: 45 } },
  { id: "SM-F10", name: "Left Hand", side: "front", dimensions: "6 × 5 cm", basePriceWeekly: 950, status: "expired", specs: "Back-of-hand emblem stamp; refreshed every 48 hours.", visibilityNote: "Previous campaign completed; open for immediate re-booking.", photoAnchor: { xPct: 18, yPct: 55 } },
  { id: "SM-F11", name: "Right Hand", side: "front", dimensions: "6 × 5 cm", basePriceWeekly: 1100, status: "available", specs: "Greeting-hand placement seen during every handshake and coffee pour.", visibilityNote: "Unmissable micro-placement.", photoAnchor: { xPct: 82, yPct: 55 } },
  { id: "SM-F12", name: "Left Thigh", side: "front", dimensions: "18 × 12 cm", basePriceWeekly: 900, status: "available", specs: "Upper-leg placement for shorts, marathon, and cycling campaigns.", visibilityNote: "Generous horizontal real estate.", photoAnchor: { xPct: 41, yPct: 62 } },
  { id: "SM-F13", name: "Right Thigh", side: "front", dimensions: "18 × 12 cm", basePriceWeekly: 900, status: "pending", specs: "Upper-leg placement ideal for bold typographic lockups.", visibilityNote: "Pending creative approval for Q2 activation.", photoAnchor: { xPct: 59, yPct: 62 }, currentSponsor: "VoltPack (Review)" },
  { id: "SM-F14", name: "Left Calf", side: "front", dimensions: "14 × 8 cm", basePriceWeekly: 750, status: "available", specs: "Lower-leg placement visible during commutes, runs, and events.", visibilityNote: "Budget-friendly street-level exposure.", photoAnchor: { xPct: 41, yPct: 79 } },
  { id: "SM-F15", name: "Right Calf", side: "front", dimensions: "14 × 8 cm", basePriceWeekly: 750, status: "reserved", specs: "Paired or solo lower-leg placement for athletic brands.", visibilityNote: "Booked for upcoming city 10K.", photoAnchor: { xPct: 59, yPct: 79 }, currentSponsor: "PaceMaker" },
  { id: "SM-F16", name: "Left Foot", side: "front", dimensions: "8 × 5 cm", basePriceWeekly: 500, status: "available", specs: "Top-of-foot or custom branded sock/sneaker tie-in.", visibilityNote: "Entry-level shameless sponsorship tier.", photoAnchor: { xPct: 40, yPct: 92 } },
  { id: "SM-F17", name: "Right Foot", side: "front", dimensions: "8 × 5 cm", basePriceWeekly: 500, status: "expired", specs: "Footwear or barefoot beach-event placement.", visibilityNote: "Recently expired; ready for new sponsor.", photoAnchor: { xPct: 60, yPct: 92 } },
  { id: "SM-B01", name: "Upper Back", side: "back", dimensions: "34 × 24 cm", basePriceWeekly: 3400, status: "available", specs: "The biggest billboard on the entire body. Full-color transfer or custom back-print.", visibilityNote: "Dominates queues, crowded venues, and walking-away shots.", photoAnchor: { xPct: 50, yPct: 29 }, auctionEligible: true, currentBid: 3900, auctionEndsIn: "1d 19h" },
  { id: "SM-B02", name: "Lower Back", side: "back", dimensions: "24 × 11 cm", basePriceWeekly: 1900, status: "reserved", specs: "Classic horizontal banner placement with unmistakable comedic value.", visibilityNote: "Guaranteed conversation starter and social media magnet.", photoAnchor: { xPct: 50, yPct: 45 }, currentSponsor: "BoldInk Press" },
  { id: "SM-B03", name: "Left Upper Arm (Back)", side: "back", dimensions: "10 × 8 cm", basePriceWeekly: 1100, status: "available", specs: "Tricep placement visible from behind in short sleeves.", visibilityNote: "Clean secondary branding surface.", photoAnchor: { xPct: 28, yPct: 31 } },
  { id: "SM-B04", name: "Right Upper Arm (Back)", side: "back", dimensions: "10 × 8 cm", basePriceWeekly: 1100, status: "available", specs: "Tricep placement ideal for QR codes or punchy slogans.", visibilityNote: "High scan rate in coffee lines.", photoAnchor: { xPct: 72, yPct: 31 } },
  { id: "SM-B05", name: "Left Forearm (Back)", side: "back", dimensions: "13 × 6 cm", basePriceWeekly: 950, status: "available", specs: "Outer forearm strip visible while typing or commuting.", visibilityNote: "Great for tech and SaaS logos.", photoAnchor: { xPct: 22, yPct: 45 } },
  { id: "SM-B06", name: "Right Forearm (Back)", side: "back", dimensions: "13 × 6 cm", basePriceWeekly: 950, status: "pending", specs: "Outer forearm placement with high everyday visibility.", visibilityNote: "Awaiting final artwork dimensions.", photoAnchor: { xPct: 78, yPct: 45 }, currentSponsor: "NerdFuel (Review)" },
  { id: "SM-B07", name: "Left Thigh (Back)", side: "back", dimensions: "17 × 12 cm", basePriceWeekly: 800, status: "available", specs: "Hamstring placement for athletic and outdoor campaigns.", visibilityNote: "Visible to every runner behind me.", photoAnchor: { xPct: 41, yPct: 62 } },
  { id: "SM-B08", name: "Right Thigh (Back)", side: "back", dimensions: "17 × 12 cm", basePriceWeekly: 800, status: "available", specs: "Hamstring placement for bold contrasting marks.", visibilityNote: "Strong visibility in cycling and running events.", photoAnchor: { xPct: 59, yPct: 62 } },
  { id: "SM-B09", name: "Left Calf (Back)", side: "back", dimensions: "15 × 9 cm", basePriceWeekly: 850, status: "active", specs: "Prime rear-calf billboard — directly in the eyeline of trailing pedestrians.", visibilityNote: "Surprisingly high recall in urban foot traffic.", photoAnchor: { xPct: 41, yPct: 79 }, currentSponsor: "StepUp Socks" },
  { id: "SM-B10", name: "Right Calf (Back)", side: "back", dimensions: "15 × 9 cm", basePriceWeekly: 850, status: "available", specs: "Rear-calf canvas built for punchy two-word taglines.", visibilityNote: "Pairs well with Left Calf for full-stride takeover.", photoAnchor: { xPct: 59, yPct: 79 } },
];

export const MOCK_BOOKINGS: BookingRecord[] = [
  { id: "BK-101", zoneId: "SM-F03", zoneName: "Neck", advertiser: "Kinetix Audio", model: "fixed", startDate: "2026-11-20", endDate: "2026-12-20", amount: 8160, status: "active" },
  { id: "BK-102", zoneId: "SM-F06", zoneName: "Left Upper Arm", advertiser: "StrideLab", model: "fixed", startDate: "2026-11-25", endDate: "2026-12-09", amount: 2590, status: "active" },
  { id: "BK-103", zoneId: "SM-F08", zoneName: "Left Forearm", advertiser: "RoastHaus", model: "auction", startDate: "2026-11-22", endDate: "2026-12-06", amount: 2450, status: "active" },
  { id: "BK-104", zoneId: "SM-F05", zoneName: "Abdomen", advertiser: "HydraSalt Co.", model: "fixed", startDate: "2026-12-10", endDate: "2026-12-24", amount: 2960, status: "reserved" },
  { id: "BK-105", zoneId: "SM-B02", zoneName: "Lower Back", advertiser: "BoldInk Press", model: "auction", startDate: "2026-12-15", endDate: "2027-01-14", amount: 6460, status: "reserved" },
  { id: "BK-106", zoneId: "SM-F02", zoneName: "Face (Cheek)", advertiser: "Veloce Espresso", model: "fixed", startDate: "2026-12-05", endDate: "2026-12-12", amount: 3200, status: "pending" },
  { id: "BK-107", zoneId: "SM-F10", zoneName: "Left Hand", advertiser: "PixelMint", model: "fixed", startDate: "2026-10-01", endDate: "2026-10-15", amount: 1750, status: "expired" },
];

export const MOCK_SPONSORS: SponsorRecord[] = [
  { id: "SP-01", name: "Kinetix Audio", monogram: "KX", industry: "Consumer Tech", tier: "current", zoneName: "Neck", period: "Nov 20 – Dec 20, 2026", summary: "Stage and keynote neck placement across three design summits.", featurePath: "/gallery" },
  { id: "SP-02", name: "StrideLab", monogram: "SL", industry: "Athletic Wear", tier: "current", zoneName: "Left Upper Arm", period: "Nov 25 – Dec 09, 2026", summary: "City morning run series with high-contrast deltoid transfer.", featurePath: "/gallery" },
  { id: "SP-03", name: "RoastHaus", monogram: "RH", industry: "Specialty Coffee", tier: "current", zoneName: "Left Forearm", period: "Nov 22 – Dec 06, 2026", summary: "Daily cafe circuit placement paired with iced-latte photo drops.", featurePath: "/gallery" },
  { id: "SP-04", name: "PixelMint", monogram: "PM", industry: "Design Tools", tier: "previous", zoneName: "Left Hand", period: "Oct 01 – Oct 15, 2026", summary: "Handshake-driven product launch campaign across 40+ founder meetings.", featurePath: "/gallery" },
  { id: "SP-05", name: "CloudCrumb", monogram: "CC", industry: "Artisan Bakery", tier: "previous", zoneName: "Upper Back", period: "Aug 10 – Sep 09, 2026", summary: "Full upper-back takeover during summer street-market weekends.", featurePath: "/" },
];

export const MOCK_GALLERY: CampaignMediaItem[] = [
  { id: "GAL-01", title: "Morning Cafe Circuit", sponsor: "RoastHaus", zoneName: "Left Forearm", location: "Downtown Roastery", type: "photo", image: coffeeImg, imageWidth: 944, imageHeight: 704, caption: "Natural daylight forearm placement captured during the daily iced coffee run." },
  { id: "GAL-02", title: "Golden Hour City 10K", sponsor: "StrideLab", zoneName: "Left Upper Arm", location: "Waterfront Loop", type: "photo", image: marathonImg, imageWidth: 944, imageHeight: 704, caption: "High-motion upper-arm transfer holding up through 10 kilometers of street crowds." },
  { id: "GAL-03", title: "Keynote Stage Spotlight", sponsor: "Kinetix Audio", zoneName: "Neck", location: "Design Forward Summit", type: "photo", image: conferenceImg, imageWidth: 944, imageHeight: 704, caption: "Side-neck emblem visible to 800 attendees and every livestream close-up." },
  { id: "GAL-04", title: "48-Hour Forehead Auction Recap", sponsor: "Prototype Reel", zoneName: "Forehead", location: "Downtown & Transit", type: "video", duration: "01:14", caption: "Prototype video reel slot demonstrating how real-world campaign clips will appear." },
];

export const MOCK_APPLICATIONS: AdvertiserApplication[] = [
  { id: "APP-01", company: "Veloce Espresso", contact: "maya@veloce.example", requestedZoneId: "SM-F02", requestedZoneName: "Face (Cheek)", proposedDates: "Dec 05 – Dec 12, 2026", budget: 3200, model: "fixed", status: "pending", notes: "Minimalist espresso cup icon for grand opening week." },
  { id: "APP-02", company: "VoltPack Energy", contact: "leo@voltpack.example", requestedZoneId: "SM-F13", requestedZoneName: "Right Thigh", proposedDates: "Dec 18 – Jan 01, 2027", budget: 1665, model: "fixed", status: "pending", notes: "Bold lightning mark for New Year's charity run." },
  { id: "APP-03", company: "NerdFuel Labs", contact: "sam@nerdfuel.example", requestedZoneId: "SM-B06", requestedZoneName: "Right Forearm (Back)", proposedDates: "Dec 12 – Dec 26, 2026", budget: 1750, model: "auction", status: "pending", notes: "QR code linking to developer swag drop." },
];

/**
 * Enforces exclusive non-overlapping bookings per zone.
 * Expired bookings do not block future reservations.
 */
export function hasOverlappingBooking(
  zoneId: string,
  startDate: string,
  endDate: string,
  bookings: BookingRecord[],
): BookingRecord | undefined {
  if (!startDate || !endDate || startDate > endDate) return undefined;
  return bookings.find((b) => {
    if (b.zoneId !== zoneId) return false;
    if (b.status === "expired") return false;
    return startDate <= b.endDate && endDate >= b.startDate;
  });
}