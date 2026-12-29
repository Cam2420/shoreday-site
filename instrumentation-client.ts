import { analytics } from "@heycatch/sdk";
import { rememberLandingTags } from "./lib/attribution";
import { filterCapture } from "./lib/heycatch";
import { allows, subscribe, syncOtherTabs } from "./lib/consent";

syncOtherTabs();
let measuring = allows("analytics");
let advertising = allows("reddit");
rememberLandingTags(window.location);
// Do not let an old SDK opt-in override a browser signal or a cleared choice.
function startAnalytics(newGrant: boolean) {
  analytics.init({
    projectKey: "hck_pk_EX9xDcEJ4X_V8WbpnHyYiANNKU-KoEmM",
    site: "landing",
    install: { framework: "nextjs", frameworkVersion: "16", agent: "codex" },
    persistence: "localStorage",
    collectIp: false,
    respectDnt: true,
    optOutCapturingByDefault: newGrant,
    maskAllText: true,
    maskAllElementAttributes: true,
    beforeSend: filterCapture,
  });
  if (newGrant) analytics.optInCapturing();
}

if (measuring) startAnalytics(false);

subscribe(() => {
  const next = allows("analytics");
  const reddit = allows("reddit");
  if (measuring !== next) {
    measuring = next;
    if (next) startAnalytics(true);
    else {
      analytics.optOutCapturing();
      try { localStorage.removeItem("shoreday_anon_id"); } catch { /* Storage blocked. */ }
    }
  }
  // The pixel has no unload API. Discard it when permission is withdrawn.
  if (advertising && !reddit) window.location.reload();
  advertising = reddit;
});
