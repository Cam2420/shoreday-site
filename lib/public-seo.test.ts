import { describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { POST } from "@/app/api/csp-report/route";
import { GUIDES } from "@/data/guides";
import { SHIP_GUIDES } from "@/data/ships";
import { SITE_URL } from "@/data/shoreday";
import { directoryTitle, pageMetadata } from "./seo";

describe("public search metadata", () => {
  it("retains editorial dates across builds and matches article records", () => {
    const entries = sitemap();
    const dates = new Map(entries.map(row => [row.url, row.lastModified]));
    expect(dates.size).toBe(entries.length);
    for (const row of entries) {
      expect(row.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(row.lastModified!).toISOString().slice(0, 10)).toBe(row.lastModified);
    }
    for (const guide of [...GUIDES, ...SHIP_GUIDES]) {
      const path = ("ship" in guide ? "/ships/" : "/") + guide.slug;
      expect(dates.get(SITE_URL + path)).toBe(guide.dateModified.slice(0, 10));
      for (const stamp of [guide.datePublished, guide.dateModified]) {
        expect(stamp).toMatch(/T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/);
      }
      expect(Date.parse(guide.datePublished)).toBeLessThanOrEqual(Date.parse(guide.dateModified));
    }
  });

  it("keeps full topics and flags oversize copy without slicing it", () => {
    const topic = "A".repeat(50);
    expect(directoryTitle(topic, "")).toBe(topic);
    expect(directoryTitle(topic, "", "Nassau walks from the port"))
      .toBe("Nassau walks from the port | ShoreDay");
    expect(() => pageMetadata("A".repeat(61), "B".repeat(120), "/test")).toThrow(/title/);
    expect(() => pageMetadata(topic, "B".repeat(109), "/test")).toThrow(/description/);
  });
});

describe("CSP reports", () => {
  const send = (type: string, body: string) => POST(new Request("https://shoredayapp.com/api/csp-report", {
    method: "POST", headers: { "Content-Type": type }, body,
  }));
  it("accepts both browser formats and strips paths and parameters", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const url = "https://example.com/private?customer=123";
      const modern = [{ type: "csp-violation", body: { effectiveDirective: "img-src", blockedURL: url } }];
      const legacy = { "csp-report": { "effective-directive": "img-src", "blocked-uri": url } };
      expect((await send("application/reports+json", JSON.stringify(modern))).status).toBe(204);
      expect((await send("application/csp-report", JSON.stringify(legacy))).status).toBe(204);
      expect(warn.mock.calls).toEqual(Array(2).fill(["csp-report", ["img-src example.com"]]));
    } finally {
      warn.mockRestore();
    }
  });
  it("rejects other types, invalid JSON and oversized bodies", async () => {
    expect((await send("text/plain", "{}")).status).toBe(415);
    expect((await send("application/csp-report", "{")).status).toBe(400);
    expect((await send("application/csp-report", " ".repeat(33000))).status).toBe(413);
  });
});
