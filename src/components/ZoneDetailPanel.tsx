import { AlertTriangle, Calendar, Gavel, Ruler, ShieldCheck, Tag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  DURATION_OPTIONS,
  STATUS_META,
  hasOverlappingBooking,
  type BookingRecord,
  type PlacementZone,
} from "@/data/mock-inventory";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ZoneDetailPanelProps {
  zone: PlacementZone;
  bookings: BookingRecord[];
}

function addDays(isoDate: string, days: number): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

export function ZoneDetailPanel({ zone, bookings }: ZoneDetailPanelProps) {
  const [durationId, setDurationId] = useState(DURATION_OPTIONS[0]?.id ?? "7d");
  const [startDate, setStartDate] = useState("2026-12-01");
  const [brandName, setBrandName] = useState("");
  const [bidAmount, setBidAmount] = useState("");

  const duration = DURATION_OPTIONS.find((d) => d.id === durationId) ?? DURATION_OPTIONS[0]!;
  const endDate = addDays(startDate, duration.days);
  const estimatedTotal = Math.round(zone.basePriceWeekly * duration.multiplier);
  const conflict = hasOverlappingBooking(zone.id, startDate, endDate, bookings);
  const statusInfo = STATUS_META[zone.status];
  const minBid = (zone.currentBid ?? zone.basePriceWeekly) + 250;

  function handleFixedPrototype(e: React.FormEvent) {
    e.preventDefault();
    if (!brandName.trim()) {
      toast.error("Enter a brand or advertiser name first.");
      return;
    }
    if (conflict) {
      toast.error(`Dates overlap with ${conflict.advertiser} (${conflict.startDate} to ${conflict.endDate}).`);
      return;
    }
    toast.success(
      `Prototype inquiry logged for ${zone.name} (${brandName.trim()}, $${estimatedTotal.toLocaleString()}). No payment processed.`,
    );
    setBrandName("");
  }

  function handleAuctionPrototype(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number(bidAmount);
    if (!Number.isFinite(parsed) || parsed < minBid) {
      toast.error(`Prototype bid must be at least $${minBid.toLocaleString()}.`);
      return;
    }
    toast.success(`Prototype bid of $${parsed.toLocaleString()} recorded for ${zone.name}. Live auctions coming soon.`);
    setBidAmount("");
  }

  return (
    <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Zone {zone.id} · {zone.side === "front" ? "Front" : "Back"}
          </p>
          <h3 className="mt-1 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            {zone.name}
          </h3>
        </div>
        <Badge variant="outline" className={cn("font-mono text-xs uppercase", statusInfo.badgeClass)}>
          <span className={cn("mr-1.5 h-2 w-2 rounded-full", statusInfo.dotClass)} />
          {statusInfo.label}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md border border-border bg-background p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Ruler className="h-3.5 w-3.5" />
            Dimensions
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-foreground">{zone.dimensions}</p>
        </div>
        <div className="rounded-md border border-border bg-background p-3">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Tag className="h-3.5 w-3.5" />
            Base Rate
          </div>
          <p className="mt-1 font-mono text-sm font-bold text-foreground">
            ${zone.basePriceWeekly.toLocaleString()} / wk
          </p>
        </div>
      </div>

      <div className="space-y-1.5 text-sm">
        <p className="font-medium text-foreground">{zone.visibilityNote}</p>
        <p className="text-muted-foreground">{zone.specs}</p>
        {zone.currentSponsor && (
          <p className="font-mono text-xs text-primary">Current / Pending: {zone.currentSponsor}</p>
        )}
      </div>

      <div className="space-y-3 border-t border-border pt-4">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Campaign Duration
          </Label>
          <span className="font-mono text-xs text-muted-foreground">
            {startDate} → {endDate}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {DURATION_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDurationId(opt.id)}
              className={cn(
                "rounded-md border px-2.5 py-2 text-xs font-medium transition-colors",
                opt.id === duration.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:bg-muted",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
          <Label htmlFor="start-date" className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            Start Date (Exclusive Check)
          </Label>
          <Input
            id="start-date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full sm:w-44 font-mono text-xs"
          />
        </div>

        {conflict ? (
          <div className="flex items-start gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Exclusive booking conflict: <strong>{conflict.advertiser}</strong> holds {zone.name} from{" "}
              {conflict.startDate} to {conflict.endDate}. Pick a non-overlapping window.
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-md border border-status-available/30 bg-status-available/10 px-3 py-2 text-xs text-status-available">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>No overlapping exclusive bookings for {startDate} – {endDate}.</span>
          </div>
        )}
      </div>

      <Tabs defaultValue="fixed" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="fixed">Fixed Price</TabsTrigger>
          <TabsTrigger value="auction">
            <Gavel className="mr-1.5 h-3.5 w-3.5" />
            Auction
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fixed" className="mt-4 space-y-3">
          <div className="flex items-baseline justify-between rounded-md bg-muted px-3 py-2.5">
            <span className="text-xs font-medium text-muted-foreground">Prototype Campaign Total</span>
            <span className="font-mono text-xl font-bold text-foreground">
              ${estimatedTotal.toLocaleString()}
            </span>
          </div>
          <form onSubmit={handleFixedPrototype} className="space-y-3">
            <Input
              placeholder="Your company or brand name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              aria-label="Company or brand name"
            />
            <Button type="submit" className="w-full" disabled={Boolean(conflict)}>
              Request Fixed-Price Slot (Prototype)
            </Button>
          </form>
          <p className="font-mono text-[11px] text-muted-foreground">
            Prototype only — Stripe &amp; PayPal checkout will connect in a later stage.
          </p>
        </TabsContent>

        <TabsContent value="auction" className="mt-4 space-y-3">
          <div className="flex items-center justify-between rounded-md bg-muted px-3 py-2.5">
            <div>
              <p className="text-xs text-muted-foreground">Current Highest Bid</p>
              <p className="font-mono text-xl font-bold text-foreground">
                ${(zone.currentBid ?? zone.basePriceWeekly).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Window</p>
              <p className="font-mono text-xs font-bold text-primary">
                {zone.auctionEndsIn ?? "Next Drop"}
              </p>
            </div>
          </div>
          <form onSubmit={handleAuctionPrototype} className="space-y-3">
            <Input
              type="number"
              min={minBid}
              step={50}
              placeholder={`Min bid $${minBid.toLocaleString()}`}
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              aria-label="Prototype auction bid amount"
            />
            <Button type="submit" variant="secondary" className="w-full">
              Place Prototype Bid
            </Button>
          </form>
          <p className="font-mono text-[11px] text-muted-foreground">
            Prototype auction UI — no real bids or escrow charges are executed.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}