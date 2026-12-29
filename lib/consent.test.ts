import { afterEach, beforeEach, expect, it, vi } from "vitest";

beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal("window", Object.assign(new EventTarget(), {
    localStorage: { getItem: vi.fn(), setItem: vi.fn() },
    rdt: vi.fn(),
  }));
  vi.stubGlobal("navigator", { sendBeacon: vi.fn(() => true) });
});

afterEach(() => vi.unstubAllGlobals());

it.each([
  [null, false, false],
  ["invalid", false, false],
  ["none", false, false],
  ["analytics", true, false],
  ["reddit", false, true],
  ["both", true, true],
] as const)("respects %s for the two independent destinations", async (value, analytics, ads) => {
  vi.mocked(window.localStorage.getItem).mockReturnValue(value);
  const { track } = await import("./analytics");
  track("whatsapp_click");
  track("whatsapp_cta_click");
  expect(navigator.sendBeacon).toHaveBeenCalledTimes(analytics ? 2 : 0);
  expect(window.rdt).toHaveBeenCalledTimes(ads ? 1 : 0);
  if (!analytics) expect(window.localStorage.setItem).not.toHaveBeenCalled();
});

it.each([{ globalPrivacyControl: true }, { doNotTrack: "1" }])("prioritizes %j over saved consent", async signal => {
  vi.mocked(window.localStorage.getItem).mockReturnValue("both");
  vi.stubGlobal("navigator", signal);
  const { choice } = await import("./consent");
  expect(choice()).toBe("none");
});

it("starts off with blocked storage and applies withdrawal immediately", async () => {
  const { saveChoice, choice, subscribe } = await import("./consent");
  vi.stubGlobal("window", new EventTarget());
  const spy = vi.fn();
  const remove = subscribe(spy);
  expect(choice()).toBeNull();
  saveChoice("analytics");
  expect(choice()).toBe("analytics");
  saveChoice("none");
  expect(choice()).toBe("none");
  remove();
  expect(spy).toHaveBeenCalledTimes(2);
});
