import { Camera, RotateCcw, User } from "lucide-react";
import { useState } from "react";
import heroEditorial from "@/assets/hero-editorial.jpg";
import {
  STATUS_META,
  type BodySide,
  type PlacementStatus,
  type PlacementZone,
} from "@/data/mock-inventory";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BodyMapProps {
  zones: PlacementZone[];
  selectedZoneId: string;
  onSelectZone: (zone: PlacementZone) => void;
  statusFilter: PlacementStatus | "all";
}

interface ZoneShape {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rx?: number;
}

const FRONT_SHAPES: ZoneShape[] = [
  { id: "SM-F01", x: 118, y: 24, w: 44, h: 16, rx: 6 }, // Forehead
  { id: "SM-F02", x: 120, y: 43, w: 40, h: 24, rx: 8 }, // Face
  { id: "SM-F03", x: 126, y: 74, w: 28, h: 20, rx: 5 }, // Neck
  { id: "SM-F04", x: 100, y: 102, w: 80, h: 52, rx: 10 }, // Chest
  { id: "SM-F05", x: 106, y: 158, w: 68, h: 56, rx: 10 }, // Abdomen
  { id: "SM-F06", x: 66, y: 108, w: 28, h: 58, rx: 12 }, // L Upper Arm
  { id: "SM-F07", x: 186, y: 108, w: 28, h: 58, rx: 12 }, // R Upper Arm
  { id: "SM-F08", x: 56, y: 172, w: 26, h: 56, rx: 10 }, // L Forearm
  { id: "SM-F09", x: 198, y: 172, w: 26, h: 56, rx: 10 }, // R Forearm
  { id: "SM-F10", x: 48, y: 234, w: 24, h: 28, rx: 8 }, // L Hand
  { id: "SM-F11", x: 208, y: 234, w: 24, h: 28, rx: 8 }, // R Hand
  { id: "SM-F12", x: 100, y: 224, w: 36, h: 78, rx: 12 }, // L Thigh
  { id: "SM-F13", x: 144, y: 224, w: 36, h: 78, rx: 12 }, // R Thigh
  { id: "SM-F14", x: 104, y: 310, w: 30, h: 74, rx: 11 }, // L Calf
  { id: "SM-F15", x: 146, y: 310, w: 30, h: 74, rx: 11 }, // R Calf
  { id: "SM-F16", x: 96, y: 392, w: 38, h: 22, rx: 8 }, // L Foot
  { id: "SM-F17", x: 146, y: 392, w: 38, h: 22, rx: 8 }, // R Foot
];

const BACK_SHAPES: ZoneShape[] = [
  { id: "SM-B01", x: 98, y: 102, w: 84, h: 58, rx: 10 }, // Upper Back
  { id: "SM-B02", x: 106, y: 164, w: 68, h: 48, rx: 10 }, // Lower Back
  { id: "SM-B03", x: 66, y: 108, w: 28, h: 58, rx: 12 }, // L Upper Arm
  { id: "SM-B04", x: 186, y: 108, w: 28, h: 58, rx: 12 }, // R Upper Arm
  { id: "SM-B05", x: 56, y: 172, w: 26, h: 56, rx: 10 }, // L Forearm
  { id: "SM-B06", x: 198, y: 172, w: 26, h: 56, rx: 10 }, // R Forearm
  { id: "SM-B07", x: 100, y: 224, w: 36, h: 78, rx: 12 }, // L Thigh
  { id: "SM-B08", x: 144, y: 224, w: 36, h: 78, rx: 12 }, // R Thigh
  { id: "SM-B09", x: 104, y: 310, w: 30, h: 74, rx: 11 }, // L Calf
  { id: "SM-B10", x: 146, y: 310, w: 30, h: 74, rx: 11 }, // R Calf
];

export function BodyMap({ zones, selectedZoneId, onSelectZone, statusFilter }: BodyMapProps) {
  const [side, setSide] = useState<BodySide>("front");
  const [viewMode, setViewMode] = useState<"avatar" | "photo">("avatar");

  const zoneById = new Map(zones.map((z) => [z.id, z]));
  const shapes = side === "front" ? FRONT_SHAPES : BACK_SHAPES;
  const sideZones = zones.filter((z) => z.side === side);

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-md border border-border bg-muted p-1">
          <Button
            type="button"
            size="sm"
            variant={side === "front" ? "default" : "ghost"}
            onClick={() => setSide("front")}
          >
            Front View
          </Button>
          <Button
            type="button"
            size="sm"
            variant={side === "back" ? "default" : "ghost"}
            onClick={() => setSide("back")}
          >
            <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
            Back View
          </Button>
        </div>

        <div className="inline-flex rounded-md border border-border bg-muted p-1">
          <Button
            type="button"
            size="sm"
            variant={viewMode === "avatar" ? "secondary" : "ghost"}
            onClick={() => setViewMode("avatar")}
          >
            <User className="mr-1.5 h-3.5 w-3.5" />
            Avatar
          </Button>
          <Button
            type="button"
            size="sm"
            variant={viewMode === "photo" ? "secondary" : "ghost"}
            onClick={() => setViewMode("photo")}
          >
            <Camera className="mr-1.5 h-3.5 w-3.5" />
            Photo Pair
          </Button>
        </div>
      </div>

      {viewMode === "avatar" ? (
        <div className="relative mx-auto w-full max-w-[300px] py-2">
          <svg
            viewBox="0 0 280 430"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`Interactive ${side} body advertising map`}
          >
            {/* Subtle silhouette guide */}
            <g fill="var(--secondary)" stroke="var(--border)" strokeWidth="1.5">
              <ellipse cx="140" cy="45" rx="26" ry="30" />
              <rect x="125" y="72" width="30" height="24" rx="6" />
              <path d="M96 98 Q140 90 184 98 L180 218 Q140 226 100 218 Z" />
              <rect x="64" y="106" width="30" height="126" rx="14" />
              <rect x="186" y="106" width="30" height="126" rx="14" />
              <rect x="98" y="220" width="38" height="170" rx="14" />
              <rect x="144" y="220" width="38" height="170" rx="14" />
            </g>

            {shapes.map((shape) => {
              const zone = zoneById.get(shape.id);
              if (!zone) return null;
              const isSelected = zone.id === selectedZoneId;
              const isDimmed = statusFilter !== "all" && zone.status !== statusFilter;
              const fill = STATUS_META[zone.status].fillVar;

              return (
                <g
                  key={zone.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${zone.name} (${zone.id}) — ${STATUS_META[zone.status].label}, $${zone.basePriceWeekly}/wk`}
                  className="cursor-pointer outline-none"
                  onClick={() => onSelectZone(zone)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectZone(zone);
                    }
                  }}
                >
                  <rect
                    x={shape.x}
                    y={shape.y}
                    width={shape.w}
                    height={shape.h}
                    rx={shape.rx ?? 6}
                    fill={fill}
                    fillOpacity={isDimmed ? 0.14 : isSelected ? 0.92 : 0.45}
                    stroke={isSelected ? "var(--foreground)" : fill}
                    strokeWidth={isSelected ? 2.5 : 1.25}
                    className="transition-all duration-150 hover:fill-opacity-80"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-md border border-border bg-ink">
          <img
            src={heroEditorial}
            alt="Photo-paired placement reference"
            width={1600}
            height={912}
            loading="lazy"
            className="h-[360px] w-full object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-ink/35" />
          {sideZones.slice(0, 8).map((zone) => {
            const isSelected = zone.id === selectedZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone)}
                style={{ left: `${zone.photoAnchor.xPct}%`, top: `${zone.photoAnchor.yPct}%` }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-2 py-0.5 font-mono text-[10px] font-bold transition-transform",
                  isSelected
                    ? "z-10 scale-110 border-primary-foreground bg-primary text-primary-foreground"
                    : "border-ink-foreground/60 bg-ink/85 text-ink-foreground hover:scale-105",
                )}
              >
                {zone.id}
              </button>
            );
          })}
          <p className="absolute bottom-2 left-2 right-2 rounded bg-ink/85 px-2.5 py-1.5 font-mono text-[11px] text-ink-foreground">
            Photo-pairing prototype: real studio front/back photos map directly to each zone&apos;s anchor coordinates.
          </p>
        </div>
      )}

      {/* Mobile-friendly zone chips */}
      <div className="border-t border-border pt-3">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {side === "front" ? "Front" : "Back"} Zones ({sideZones.length})
        </p>
        <div className="flex flex-wrap gap-1.5">
          {sideZones.map((zone) => {
            const active = zone.id === selectedZoneId;
            const dimmed = statusFilter !== "all" && zone.status !== statusFilter;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => onSelectZone(zone)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-foreground hover:bg-muted",
                  dimmed && "opacity-40",
                )}
              >
                <span className={cn("h-2 w-2 rounded-full", STATUS_META[zone.status].dotClass)} />
                {zone.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}