import { createFileRoute } from "@tanstack/react-router";
import { Check, Lock, Plug, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  STATUS_META,
  type AdvertiserApplication,
  type PlacementStatus,
  type PlacementZone,
} from "@/data/mock-inventory";
import { FUTURE_INTEGRATIONS, marketplaceService } from "@/services/marketplace";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Private Admin Console — Shameless Marketing" },
      { name: "description", content: "Private administrative dashboard prototype for Shameless Marketing." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Private Admin Console — Shameless Marketing" },
      { property: "og:description", content: "Private administrative dashboard prototype." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});

const ALL_STATUSES: PlacementStatus[] = ["available", "pending", "reserved", "active", "expired"];

function AdminDashboard() {
  const [zones, setZones] = useState<PlacementZone[]>(() => marketplaceService.getZones());
  const bookings = marketplaceService.getBookings();
  const [applications, setApplications] = useState<AdvertiserApplication[]>(() =>
    marketplaceService.getApplications(),
  );

  const activeRevenue = bookings
    .filter((b) => b.status === "active" || b.status === "reserved")
    .reduce((sum, b) => sum + b.amount, 0);
  const pendingRevenue = applications
    .filter((a) => a.status === "pending")
    .reduce((sum, a) => sum + a.budget, 0);
  const occupiedCount = zones.filter((z) => z.status === "active" || z.status === "reserved").length;
  const openApprovals = applications.filter((a) => a.status === "pending").length;

  function updateZoneStatus(zoneId: string, nextStatus: PlacementStatus) {
    setZones((prev) => prev.map((z) => (z.id === zoneId ? { ...z, status: nextStatus } : z)));
    toast.success(`Updated ${zoneId} to ${STATUS_META[nextStatus].label} (mock state).`);
  }

  function handleApplicationDecision(appId: string, decision: "approved" | "rejected") {
    setApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status: decision } : a)),
    );
    toast.success(`Application ${appId} marked ${decision} (prototype).`);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-ink px-5 py-4 text-ink-foreground">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-primary" />
          <div>
            <h1 className="font-display text-xl font-extrabold">Private Admin Console</h1>
            <p className="font-mono text-xs text-ink-foreground/70">
              Unlisted prototype route · Mock data only · Auth &amp; role gating will attach with Lovable Cloud
            </p>
          </div>
        </div>
        <Badge className="bg-primary text-primary-foreground font-mono text-xs">INTERNAL</Badge>
      </div>

      {/* Revenue & Inventory Overview */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="font-mono text-xs uppercase text-muted-foreground">Booked Revenue</p>
          <p className="mt-2 font-mono text-2xl font-bold">${activeRevenue.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="font-mono text-xs uppercase text-muted-foreground">Pending Pipeline</p>
          <p className="mt-2 font-mono text-2xl font-bold">${pendingRevenue.toLocaleString()}</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="font-mono text-xs uppercase text-muted-foreground">Body Occupancy</p>
          <p className="mt-2 font-mono text-2xl font-bold">
            {occupiedCount} / {zones.length}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-5">
          <p className="font-mono text-xs uppercase text-muted-foreground">Approval Queue</p>
          <p className="mt-2 font-mono text-2xl font-bold">{openApprovals} pending</p>
        </div>
      </div>

      <Tabs defaultValue="approvals" className="mt-8">
        <TabsList className="flex flex-wrap h-auto justify-start gap-1">
          <TabsTrigger value="approvals">Approvals &amp; Applications ({openApprovals})</TabsTrigger>
          <TabsTrigger value="inventory">Inventory ({zones.length})</TabsTrigger>
          <TabsTrigger value="bookings">Bookings &amp; Campaigns ({bookings.length})</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="approvals" className="mt-4 space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-bold">{app.company}</span>
                  <Badge variant="outline" className="font-mono text-xs">
                    {app.requestedZoneName} ({app.requestedZoneId})
                  </Badge>
                  <Badge variant="secondary" className="font-mono text-xs uppercase">
                    {app.model}
                  </Badge>
                </div>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {app.contact} · {app.proposedDates} · ${app.budget.toLocaleString()}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{app.notes}</p>
              </div>
              <div className="flex items-center gap-2">
                {app.status === "pending" ? (
                  <>
                    <Button size="sm" onClick={() => handleApplicationDecision(app.id, "approved")}>
                      <Check className="mr-1 h-4 w-4" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleApplicationDecision(app.id, "rejected")}
                    >
                      <X className="mr-1 h-4 w-4" />
                      Reject
                    </Button>
                  </>
                ) : (
                  <Badge variant="outline" className="font-mono text-xs uppercase">
                    {app.status}
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="inventory" className="mt-4">
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Dimensions</TableHead>
                  <TableHead>Weekly Rate</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {zones.map((zone) => (
                  <TableRow key={zone.id}>
                    <TableCell className="font-mono text-xs">{zone.id}</TableCell>
                    <TableCell className="font-medium">{zone.name}</TableCell>
                    <TableCell className="font-mono text-xs">{zone.dimensions}</TableCell>
                    <TableCell className="font-mono text-xs">
                      ${zone.basePriceWeekly.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <select
                        aria-label={`Status for ${zone.name}`}
                        value={zone.status}
                        onChange={(e) =>
                          updateZoneStatus(zone.id, e.target.value as PlacementStatus)
                        }
                        className="rounded border border-border bg-background px-2 py-1 font-mono text-xs"
                      >
                        {ALL_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {STATUS_META[st].label}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="bookings" className="mt-4">
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking</TableHead>
                  <TableHead>Advertiser</TableHead>
                  <TableHead>Zone</TableHead>
                  <TableHead>Window</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>State</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((bk) => (
                  <TableRow key={bk.id}>
                    <TableCell className="font-mono text-xs">{bk.id}</TableCell>
                    <TableCell className="font-medium">{bk.advertiser}</TableCell>
                    <TableCell>{bk.zoneName}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {bk.startDate} → {bk.endDate}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      ${bk.amount.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn("font-mono text-xs", STATUS_META[bk.status].badgeClass)}
                      >
                        {STATUS_META[bk.status].label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="integrations" className="mt-4 grid gap-4 md:grid-cols-2">
          {FUTURE_INTEGRATIONS.map((item) => (
            <div key={item.id} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-display text-lg font-bold">
                  <Plug className="h-4 w-4 text-primary" />
                  {item.name}
                </div>
                <Badge variant="outline" className="font-mono text-[11px] uppercase">
                  Ready to wire
                </Badge>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{item.purpose}</p>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}