import { afterEach, expect, it, vi } from "vitest";
import { analytics } from "@heycatch/sdk";
import { track } from "./analytics";

vi.mock("@heycatch/sdk", () => ({ analytics: { trackEvent: vi.fn() } }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("counts only the existing CTA event in HeyCatch and keeps both Mixpanel events", async () => {
  const sendBeacon = vi.fn(() => true);
  vi.stubGlobal("window", { localStorage: { getItem: () => "both" }, });
  vi.stubGlobal("navigator", { sendBeacon });
  track("whatsapp_click", { surface: "home_hero" });
  track("whatsapp_cta_click", { page: "/", position: "home_hero" });
  expect(analytics.trackEvent).toHaveBeenCalledExactlyOnceWith("whatsapp_cta_click");
  const events = await Promise.all(sendBeacon.mock.calls.map(async (args: unknown[]) =>
    JSON.parse(await (args[1] as Blob).text()),
  ));
  expect(events.map(e => [e.name, e.properties])).toEqual([
    ["whatsapp_click", { surface: "home_hero" }],
    ["whatsapp_cta_click", { page: "/", position: "home_hero" }],
  ]);
});

it("still sends each existing beacon when HeyCatch is blocked", () => {
  vi.stubGlobal("window", { localStorage: { getItem: () => "both" }, });
  vi.stubGlobal("navigator", { sendBeacon: vi.fn(() => true) });
  vi.mocked(analytics.trackEvent).mockImplementationOnce(() => { throw new Error("blocked"); });
  track("whatsapp_cta_click");
  track("whatsapp_cta_click");
  expect(analytics.trackEvent).toHaveBeenCalledTimes(2);
  expect(navigator.sendBeacon).toHaveBeenCalledTimes(2);
});
