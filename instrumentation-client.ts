import { analytics } from "@heycatch/sdk";
import { rememberLandingTags } from "./lib/attribution";
import { filterCapture } from "./lib/heycatch";

rememberLandingTags(window.location);
analytics.init({
  projectKey: "hck_pk_EX9xDcEJ4X_V8WbpnHyYiANNKU-KoEmM",
  site: "landing",
  install: { framework: "nextjs", frameworkVersion: "16", agent: "codex" },
  persistence: "localStorage",
  collectIp: false,
  respectDnt: true,
  optOutCapturingByDefault:
    "globalPrivacyControl" in navigator && navigator.globalPrivacyControl === true,
  maskAllText: true,
  maskAllElementAttributes: true,
  beforeSend: filterCapture,
});
