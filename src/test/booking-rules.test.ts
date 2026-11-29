import { describe, expect, it } from "vitest";
import { hasOverlappingBooking, MOCK_BOOKINGS } from "@/data/mock-inventory";

describe("exclusive booking overlap prevention", () => {
  it("blocks an overlapping window on an active zone", () => {
    const conflict = hasOverlappingBooking("SM-F03", "2026-12-01", "2026-12-10", MOCK_BOOKINGS);
    expect(conflict?.advertiser).toBe("Kinetix Audio");
  });

  it("allows a non-overlapping window on the same zone", () => {
    const conflict = hasOverlappingBooking("SM-F03", "2026-12-21", "2026-12-28", MOCK_BOOKINGS);
    expect(conflict).toBeUndefined();
  });

  it("ignores expired bookings when checking availability", () => {
    const conflict = hasOverlappingBooking("SM-F10", "2026-10-05", "2026-10-12", MOCK_BOOKINGS);
    expect(conflict).toBeUndefined();
  });
});