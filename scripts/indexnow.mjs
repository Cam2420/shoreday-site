import { setTimeout as delay } from "node:timers/promises";

const origin = "https://shoredayapp.com";
// IndexNow ownership verification is public. The file is served at the root.
const key = "77ba3544964f4879886579988e30d39c";
const keyLocation = origin + "/" + key + ".txt";

async function readLive(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(url + " returned " + response.status);
  return response.text();
}

async function publishedUrls() {
  const [proof, xml] = await Promise.all([
    readLive(keyLocation),
    readLive(origin + "/sitemap.xml"),
  ]);
  if (proof.trim() !== key) throw new Error("Incorrect IndexNow key file");
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url.trim());
  if (!urls.length || urls.length > 10000 ||
      urls.length !== (xml.match(/<lastmod>/g) ?? []).length ||
      urls.some(url => new URL(url).origin !== origin)) {
    throw new Error("Unexpected or stale production sitemap");
  }
  return [...new Set(urls)];
}

// Allow time for the production alias to move. Only retry reads.
let urlList;
for (let attempt = 1; ; attempt++) {
  try {
    urlList = await publishedUrls();
    break;
  } catch (error) {
    if (attempt === 5) throw error;
    await delay(10000);
  }
}
console.log("Verified ownership file and " + urlList.length + " live sitemap URLs.");
if (!process.argv.includes("--dry-run")) {
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
    redirect: "error",
    signal: AbortSignal.timeout(30000),
  });
  console.log("IndexNow HTTP " + result.status);
  if (![200, 202].includes(result.status)) throw new Error("IndexNow submission failed");
}
