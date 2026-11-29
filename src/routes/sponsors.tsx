import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { marketplaceService } from "@/services/marketplace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — Shameless Marketing" },
      {
        name: "description",
        content: "Current and previous brands sponsoring real-world placements on Shameless Marketing.",
      },
      { property: "og:title", content: "Sponsors — Shameless Marketing" },
      {
        property: "og:description",
        content: "Current and previous brands sponsoring real-world placements on Shameless Marketing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SponsorsPage,
});

function SponsorsPage() {
  const sponsors = marketplaceService.getSponsors();
  const current = sponsors.filter((s) => s.tier === "current");
  const previous = sponsors.filter((s) => s.tier === "previous");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Brand Roster · Demo Data
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Sponsors
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Companies bold enough to buy real estate on a human being. All entries below are
            demonstration placeholders for the prototype.
          </p>
        </div>
        <Button asChild>
          <Link to="/">Book a Placement</Link>
        </Button>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold">Current Sponsors</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {current.map((sponsor) => (
            <article
              key={sponsor.id}
              className="flex flex-col justify-between rounded-lg border border-border bg-card p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-ink font-display text-base font-extrabold text-ink-foreground">
                    {sponsor.monogram}
                  </span>
                  <Badge className="bg-status-active/15 text-status-active border-status-active/30 font-mono text-xs" variant="outline">
                    {sponsor.zoneName}
                  </Badge>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">{sponsor.name}</h3>
                <p className="font-mono text-xs text-muted-foreground">
                  {sponsor.industry} · {sponsor.period}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{sponsor.summary}</p>
              </div>
              <Link
                to={sponsor.featurePath}
                className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:underline"
              >
                View campaign feature
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <h2 className="font-display text-2xl font-extrabold">Previous Sponsors</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {previous.map((sponsor) => (
            <article
              key={sponsor.id}
              className="flex items-start justify-between gap-4 rounded-lg border border-border bg-card/70 p-5"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border bg-muted font-display text-sm font-bold text-foreground">
                  {sponsor.monogram}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold">{sponsor.name}</h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {sponsor.zoneName} · {sponsor.period}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{sponsor.summary}</p>
                </div>
              </div>
              <Link
                to={sponsor.featurePath}
                className="shrink-0 text-sm font-semibold text-primary hover:underline"
                aria-label={`View ${sponsor.name} campaign`}
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}