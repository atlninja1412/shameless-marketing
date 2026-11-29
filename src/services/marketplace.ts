import {
  MOCK_APPLICATIONS,
  MOCK_BOOKINGS,
  MOCK_GALLERY,
  MOCK_SPONSORS,
  MOCK_ZONES,
  type AdvertiserApplication,
  type BookingRecord,
  type CampaignMediaItem,
  type PlacementZone,
  type SponsorRecord,
} from "@/data/mock-inventory";

/**
 * Clean service boundary between the UI and future backend integrations.
 * Prepared for:
 * - Lovable Cloud (database + auth for admin & bookings)
 * - Stripe / PayPal checkout adapters
 * - Microsoft Outlook Calendar availability sync
 * - Local AI agent approval & pricing automation
 */
export interface IntegrationEndpointStatus {
  id: string;
  name: string;
  purpose: string;
  mode: "prototype-mock";
}

export const FUTURE_INTEGRATIONS: IntegrationEndpointStatus[] = [
  { id: "cloud-db", name: "Database & Auth", purpose: "Persist zones, exclusive bookings, and private admin auth", mode: "prototype-mock" },
  { id: "payments", name: "Stripe & PayPal", purpose: "Fixed-price checkout and auction escrow settlements", mode: "prototype-mock" },
  { id: "outlook", name: "Microsoft Outlook Calendar", purpose: "Sync appearance dates and block overlapping bookings", mode: "prototype-mock" },
  { id: "ai-agent", name: "Local AI Agent", purpose: "Pre-screen advertiser creative and suggest dynamic pricing", mode: "prototype-mock" },
];

export const marketplaceService = {
  getZones(): PlacementZone[] {
    return MOCK_ZONES;
  },
  getBookings(): BookingRecord[] {
    return MOCK_BOOKINGS;
  },
  getSponsors(): SponsorRecord[] {
    return MOCK_SPONSORS;
  },
  getGallery(): CampaignMediaItem[] {
    return MOCK_GALLERY;
  },
  getApplications(): AdvertiserApplication[] {
    return MOCK_APPLICATIONS;
  },
};