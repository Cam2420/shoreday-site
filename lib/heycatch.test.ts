import { unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import nextConfig from "../next.config";
import { afterEach, describe, expect, it, vi } from "vitest";
import { landingContextProps, rememberLandingTags } from "./attribution";
import { filterCapture } from "./heycatch";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("HeyCatch landing integration", () => {
  it("preserves all five Mixpanel fields even if init cleans the URL before hydration", async () => {
    const tags = {
      utm_source: "tiktok",
      utm_medium: "social",
      utm_campaign: "heycatch",
      utm_content: "t",
      utm_term: "beach",
    };
    const location = new URL("https://shoredayapp.com/?email=private&" + new URLSearchParams(tags));
    vi.stubGlobal("window", { addEventListener: vi.fn(), localStorage: { getItem: () => "analytics" }, location });
    vi.stubGlobal("document", { referrer: "https://www.tiktok.com/profile" });
    const init = vi.fn(() => { location.search = "?email=private"; });
    vi.doMock("@heycatch/sdk", () => ({ analytics: { init } }));
    try {
      await import("../instrumentation-client");
      expect(init).toHaveBeenCalledTimes(1);
      expect(init).toHaveBeenCalledWith(expect.objectContaining({
        site: "landing", collectIp: false, respectDnt: true, beforeSend: filterCapture,
      }));
      const context = { page_path: "/", referrer_host: "www.tiktok.com" };
      expect(landingContextProps()).toEqual({ ...context, ...tags });
      expect(landingContextProps()).toEqual(context);
    } finally {
      vi.doUnmock("@heycatch/sdk");
    }
  });

  it("opts out on Global Privacy Control", async () => {
    vi.resetModules();
    vi.stubGlobal("window", { addEventListener: vi.fn(), location: new URL("https://shoredayapp.com") });
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    const init = vi.fn();
    vi.doMock("@heycatch/sdk", () => ({ analytics: { init } }));
    try {
      await import("../instrumentation-client");
      expect(init).not.toHaveBeenCalled();
    } finally {
      vi.doUnmock("@heycatch/sdk");
      vi.resetModules();
    }
  });

  it("keeps the named conversion free of links, message content and private campaign data", () => {
    const event = filterCapture({
      event: "whatsapp_cta_click",
      properties: {
        utm_source: "instagram", utm_content: "i", utm_campaign: "heycatch",
        utm_term: "private", utm_medium: "user@example.org",
        $current_url: "https://shoredayapp.com/?email=private",
        $session_id: "session", message: "private", phone: "123",
        $set_once: { $initial_utm_source: "private", $initial_referrer: "https://wa.me/123?text=private" },
      },
    });
    expect(event?.properties).toEqual({
      utm_source: "instagram", utm_content: "i", utm_campaign: "heycatch",
      $session_id: "session", $set_once: {},
    });
  });

  it("does not apply a previous page's campaign to a new one", () => {
    const location = new URL("https://shoredayapp.com/?utm_campaign=heycatch&utm_content=x");
    vi.stubGlobal("window", { addEventListener: vi.fn(), location });
    vi.stubGlobal("document", { referrer: "" });
    rememberLandingTags(window.location);
    location.href = "https://shoredayapp.com/about?utm_source=share";
    expect(landingContextProps()).toEqual({ page_path: "/about", utm_source: "share" });
  });

  it("keeps the short-link campaign and strips private URL and click data", () => {
    const origin = "https://shoredayapp.com";
    vi.stubGlobal("window", { addEventListener: vi.fn(), location: { origin } });
    const campaign = origin + "/?utm_source=x&utm_campaign=heycatch&utm_content=x";
    const event = filterCapture({
      event: "$autocapture",
      properties: {
        $current_url: campaign + "&email=private#token",
        $referrer: "https://example.org/profile?q=private",
        $elements: [{ tag_name: "a", href: "https://wa.me/123?text=private", $el_text: "private" }],
      },
      $set_once: { $initial_current_url: campaign + "&token=private" },
    });
    expect(event).toEqual({
      event: "$autocapture",
      properties: {
        $current_url: campaign,
        $referrer: "https://example.org",
        $elements: [{ tag_name: "a" }],
      },
      $set_once: { $initial_current_url: campaign },
    });
    expect(filterCapture(null)).toBeNull();
  });
});

describe("branded social redirects", () => {
  it.each([
    ["t", "tiktok"], ["i", "instagram"], ["x", "x"], ["f", "facebook"],
    ["r", "reddit"], ["l", "linkedin"], ["y", "youtube"], ["h", "threads"],
    ["p", "pinterest"], ["a", null], ["9", null],
  ] as const)("routes /%s to the right campaign", async (slug, source) => {
    const url = "https://shoredayapp.com/" + slug + "?utm_term=keep";
    const response = await unstable_getResponseFromNextConfig({ url, nextConfig });
    expect(response.status).toBe(302);
    const target = new URL(response.headers.get("location")!);
    expect(target.pathname).toBe("/");
    expect(target.searchParams.get("utm_source")).toBe(source);
    expect(target.searchParams.get("utm_campaign")).toBe("heycatch");
    expect(target.searchParams.get("utm_content")).toBe(slug);
    expect(target.searchParams.get("utm_term")).toBe("keep");
  });

  it.each([["ig", "instagram"], ["tiktok", "tiktok"]])("preserves /%s", async (slug, source) => {
    const rules = await nextConfig.redirects!();
    expect(rules.find((rule) => rule.source === "/" + slug)).toMatchObject({
      destination: `/?utm_source=${source}&utm_medium=social&utm_campaign=nassau_planner_bio#top`,
      permanent: false,
    });
  });
});
