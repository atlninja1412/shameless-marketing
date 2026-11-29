import { createFileRoute } from "@tanstack/react-router";
import { Film, MapPin, Play } from "lucide-react";
import { useState } from "react";
import { marketplaceService } from "@/services/marketplace";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Campaign Gallery — Shameless Marketing" },
      {
        name: "description",
        content: "Real-world photographs and video reels of Shameless Marketing body placements in action.",
      },
      { property: "og:title", content: "Campaign Gallery — Shameless Marketing" },
      {
        property: "og:description",
        content: "Real-world photographs and video reels of Shameless Marketing body placements in action.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const items = marketplaceService.getGallery();
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");
  const visible = filter === "all" ? items : items.filter((i) => i.type === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            In The Wild · Prototype Gallery
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Campaign Gallery
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Photos and video reels documenting placements in coffee shops, city runs, and conference stages.
          </p>
        </div>

        <div className="inline-flex rounded-md border border-border bg-muted p-1">
          {(["all", "photo", "video"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "rounded-sm px-3 py-1 font-mono text-xs uppercase transition-colors",
                filter === tab
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-lg border border-border bg-card"
          >
            {item.type === "photo" && item.image ? (
              <img
                src={item.image}
                alt={`${item.title} — ${item.zoneName} placement`}
                width={item.imageWidth}
                height={item.imageHeight}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-3 bg-ink p-6 text-center text-ink-foreground">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Play className="h-6 w-6 fill-current" />
                </span>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-foreground/80">
                  <Film className="h-4 w-4" />
                  Video Reel Slot · {item.duration}
                </div>
              </div>
            )}

            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="outline" className="font-mono text-xs">
                  {item.zoneName}
                </Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {item.location}
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold">{item.title}</h2>
              <p className="mt-1 font-mono text-xs text-primary">{item.sponsor}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}