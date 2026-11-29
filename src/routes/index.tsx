import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import heroEditorial from "@/assets/hero-editorial.jpg";
import { BodyMap } from "@/components/BodyMap";
import { ZoneDetailPanel } from "@/components/ZoneDetailPanel";
import {
  STATUS_META,
  type PlacementStatus,
  type PlacementZone,
} from "@/data/mock-inventory";
import { marketplaceService } from "@/services/marketplace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shameless Marketing — Your Brand Deserves Exposure" },
      {
        name: "description",
        content: "Interactive human-body advertising marketplace. Explore available placements, pricing, and current sponsors.",
      },
      { property: "og:title", content: "Shameless Marketing — Your Brand Deserves Exposure" },
      {
        property: "og:description",
        content: "Your Brand Deserves Exposure. Mine Deserves Compensation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STATUS_ORDER: PlacementStatus[] = ["available", "pending", "reserved", "active", "expired"];

function Index() {
  const zones = marketplaceService.getZones();
  const bookings = marketplaceService.getBookings();
  const currentSponsors = marketplaceService.getSponsors().filter((s) => s.tier === "current");

  const [selectedZone, setSelectedZone] = useState<PlacementZone>(zones[0]!);
  const [statusFilter, setStatusFilter] = useState<PlacementStatus | "all">("all");

  const availableCount = zones.filter((z) => z.status === "available").length;

  return (
    <div>
      {/* Full-bleed editorial hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroEditorial}
          alt="Shameless Marketing founder editorial portrait"
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover object-right opacity-65 sm:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Human Billboard Marketplace · Prototype
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-7xl">
            Your Brand Deserves Exposure. Mine Deserves Compensation.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/80 sm:text-lg">
            I rent real estate on my actual body—from forehead to calves—to companies and individuals
            who want unskippable, real-world attention. No ad blockers. No algorithms. Just skin in the game.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="#body-map">
                Explore Advertising Inventory
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/sponsors">View Current Sponsors</Link>
            </Button>
          </div>
          <p className="mt-6 font-mono text-xs text-ink-foreground/65">
            {availableCount} of {zones.length} body zones open · Demonstration data only
          </p>
        </div>
      </section>

      {/* Interactive Body Map & Inventory */}
      <section id="body-map" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Interactive Body Inventory
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
              Select any front or back placement to inspect dimensions, weekly rates, exclusive booking
              windows, and prototype fixed-price or auction controls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by availability status">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={cn(
                "rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors",
                statusFilter === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-card text-foreground hover:bg-muted",
              )}
            >
              All ({zones.length})
            </button>
            {STATUS_ORDER.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 font-mono text-xs transition-colors",
                  statusFilter === status
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-foreground hover:bg-muted",
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", STATUS_META[status].dotClass)} />
                {STATUS_META[status].label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <BodyMap
              zones={zones}
              selectedZoneId={selectedZone.id}
              onSelectZone={setSelectedZone}
              statusFilter={statusFilter}
            />
          </div>
          <div className="lg:col-span-6">
            <ZoneDetailPanel zone={selectedZone} bookings={bookings} />
          </div>
        </div>
      </section>

      {/* Current Sponsorship Highlights */}
      <section className="border-t border-border bg-secondary/45">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Currently Wearing
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Live demonstration sponsors currently occupying prime real estate.
              </p>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/sponsors">
                All Sponsors
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {currentSponsors.map((sponsor) => (
              <article
                key={sponsor.id}
                className="flex flex-col justify-between rounded-lg border border-border bg-card p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-ink font-display text-sm font-extrabold text-ink-foreground">
                      {sponsor.monogram}
                    </span>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {sponsor.zoneName}
                    </Badge>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold">{sponsor.name}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{sponsor.period}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{sponsor.summary}</p>
                </div>
                <Link
                  to={sponsor.featurePath}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:underline"
                >
                  View campaign feature
                  <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
