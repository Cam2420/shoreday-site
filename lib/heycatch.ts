import type { HeyCatchBeforeSend } from "@heycatch/sdk";
import { utmPropsFromSearch } from "./attribution";

// The SDK also nests URLs in initial-visit properties and click targets.
// Keep campaign context, never form/link destinations or arbitrary queries.
function filterFields(fields: Record<string, unknown>, conversion: boolean) {
  for (const [key, value] of Object.entries(fields)) {
    // Campaign fields can contain arbitrary user input. Retain only the
    // known short-link labels on conversions. Other sources join by session.
    if (conversion && (
      /(?:^|_)utm_/i.test(key) && !(
        (key.endsWith("utm_source") && /^(x|facebook|instagram|reddit|linkedin|tiktok|youtube|threads|pinterest)$/.test(String(value))) ||
        (key.endsWith("utm_campaign") && (value === "heycatch" || value === "nassau_planner_bio")) ||
        (key.endsWith("utm_content") && /^[a-z0-9]$/.test(String(value))) ||
        (key.endsWith("utm_medium") && value === "social")
      ) || /email|phone|message|destination|^(?:\$initial_)?(?:gclid|fbclid|msclkid|ttclid)$/i.test(key)
    )) {
      delete fields[key];
    } else if (/href|^attr__|^\$el_text$|search_keyword/i.test(key)) {
      delete fields[key];
    } else if (typeof value === "string" && /^https?:\/\//i.test(value)) {
      if (conversion) {
        // Attribute via the session without transmitting any link URLs.
        delete fields[key];
        continue;
      }
      try {
        const url = new URL(value);
        if (key.endsWith("referrer") || url.origin !== window.location.origin) {
          fields[key] = url.origin;
        } else {
          const tags = new URLSearchParams();
          for (const [tag, val] of Object.entries(utmPropsFromSearch(url.search))) {
            tags.set(tag, String(val));
          }
          url.search = tags.toString();
          url.hash = "";
          fields[key] = url.href;
        }
      } catch {
        delete fields[key];
      }
    } else if (value && typeof value === "object") {
      filterFields(value as Record<string, unknown>, conversion);
    }
  }
}

export const filterCapture: HeyCatchBeforeSend = (event) => {
  if (event) filterFields(event, event.event === "whatsapp_cta_click");
  return event;
};
