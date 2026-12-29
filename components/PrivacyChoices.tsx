"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { allows, choice, privacySignal, saveChoice, subscribe } from "@/lib/consent";

const button = "rounded-lg border border-deep-teal px-3 py-2 min-h-10 font-semibold cursor-pointer hover:bg-white";

export default function PrivacyChoices({ settings = false }: { settings?: boolean }) {
  const selected = useSyncExternalStore(subscribe, choice, () => undefined);
  const path = usePathname();
  const [saved, setSaved] = useState(false);
  if (selected === undefined || (!settings && (selected || path === "/privacy"))) return null;
  if (privacySignal()) return <p>Optional tracking is off because of your browser’s privacy signal.</p>;

  function apply(value: Parameters<typeof saveChoice>[0]) {
    saveChoice(value);
    setSaved(true);
  }

  return (
    <section aria-label="Privacy choices" className="ph-no-capture bg-sea-glass text-ocean-ink text-sm px-4 py-3">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <div className="max-w-xl">
          May we use browser storage to measure visits and WhatsApp clicks with HeyCatch
          and Mixpanel, and ad performance with Reddit? WhatsApp works either way.{" "}
          {!settings && <a className="underline" href="/privacy#choices">Privacy policy</a>}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-deep-teal">
          <button type="button" className={button} onClick={() => apply("none")}>Decline all</button>
          <button type="button" className={button} onClick={() => apply("both")}>Allow all</button>
          <details open={settings || undefined}>
            <summary className="cursor-pointer underline py-2">Choose</summary>
            <form key={selected ?? "new"} className="grid gap-2" onSubmit={event => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              apply(data.has("analytics") ? (data.has("reddit") ? "both" : "analytics")
                : data.has("reddit") ? "reddit" : "none");
            }}>
              <label><input name="analytics" type="checkbox" defaultChecked={allows("analytics", selected)} /> Website analytics</label>
              <label><input name="reddit" type="checkbox" defaultChecked={allows("reddit", selected)} /> Reddit ad measurement</label>
              <button className={button}>Save choices</button>
            </form>
          </details>
        </div>
        {settings && saved && <span role="status">Choices updated.</span>}
      </div>
    </section>
  );
}
