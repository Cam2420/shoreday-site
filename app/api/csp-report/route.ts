// Accept both the Reporting API and legacy report-uri format. Never log
// document URLs, query parameters, script samples, or raw report bodies.
const limit = 32 * 1024;

function source(value: unknown) {
  if (value === "inline" || value === "eval" || value === "data") return value;
  if (typeof value === "string" && /^https?:\/\//i.test(value)) {
    return URL.parse(value)?.hostname.slice(0, 253) || "unknown";
  }
  return "other";
}

export async function POST(request: Request) {
  const type = request.headers.get("content-type")?.split(";")[0];
  if (type !== "application/csp-report" && type !== "application/reports+json")
    return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > limit)
    return new Response(null, { status: 413 });

  const reader = request.body?.getReader();
  if (!reader) return new Response(null, { status: 400 });
  const bytes = new Uint8Array(limit);
  let count = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (count + value.length > limit) {
        await reader.cancel();
        return new Response(null, { status: 413 });
      }
      bytes.set(value, count);
      count += value.length;
    }
    const payload = JSON.parse(new TextDecoder().decode(bytes.subarray(0, count)));
    const reports = Array.isArray(payload)
      ? payload.filter((r) => r?.type === "csp-violation").map((r) => r.body)
      : [payload?.["csp-report"]];
    const violations = new Set<string>();
    for (const report of reports) {
      const directive = report?.effectiveDirective ?? report?.["effective-directive"];
      if (typeof directive !== "string" || !/^[a-z-]{1,48}$/.test(directive)) continue;
      const host = source(report.blockedURL ?? report["blocked-uri"]);
      violations.add(directive + " " + host);
      if (violations.size >= 8) break;
    }
    if (violations.size) console.warn("csp-report", [...violations]);
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
