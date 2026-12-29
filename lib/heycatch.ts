import type { HeyCatchBeforeSend } from "@heycatch/sdk";
import { utmPropsFromSearch } from "./attribution";

// The SDK also nests URLs in initial-visit properties and click targets.
// Keep campaign context, never form/link destinations or arbitrary queries.
function filterFields(fields: Record<string, unknown>) {
  for (const [key, value] of Object.entries(fields)) {
    if (/href|^attr__|^\$el_text$|search_keyword/i.test(key)) {
      delete fields[key];
    } else if (typeof value === "string" && /^https?:\/\//i.test(value)) {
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
      filterFields(value as Record<string, unknown>);
    }
  }
}

export const filterCapture: HeyCatchBeforeSend = (event) => {
  if (event) filterFields(event);
  return event;
};
