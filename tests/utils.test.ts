import { afterEach, describe, expect, it, vi } from "vitest";
import { banks, customers } from "@/lib/mock-data";
import { cn, formatCurrency, timeAgo } from "@/lib/utils";

afterEach(() => { vi.useRealTimers(); });

describe("utils", () => {
  it("formats amounts in Saudi riyal", () => {
    expect(formatCurrency(1234567.5).replace(/\s/g, " ")).toBe("SAR 1,234,567.50");
  });

  it("describes how long ago something happened", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
    expect(timeAgo("2026-06-15T11:59:30Z")).toBe("just now");
    expect(timeAgo("2026-06-15T11:30:00Z")).toBe("30m ago");
    expect(timeAgo("2026-06-15T09:00:00Z")).toBe("3h ago");
    expect(timeAgo("2026-06-13T12:00:00Z")).toBe("2d ago");
    expect(timeAgo("2026-05-01T12:00:00Z")).toBe("May 1, 2026");
  });

  it("lets the last conflicting Tailwind class win", () => {
    expect(cn("p-2 text-sm", false, "p-4")).toBe("text-sm p-4");
  });
});

describe("sample data", () => {
  it("has unique ids", () => {
    for (const list of [banks, customers]) {
      expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
    }
  });
});
