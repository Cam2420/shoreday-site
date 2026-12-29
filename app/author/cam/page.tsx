import Link from "next/link";
import { GUIDE_AUTHOR } from "@/data/author";
import GuideLinks from "@/components/marketing/GuideLinks";
import StructuredData, { BreadcrumbSchema } from "@/components/marketing/StructuredData";
import { pageMetadata } from "@/lib/seo";
import "../../home.css";
import "../../marketing.css";

const title = "Nassau Cruise Guides by Cam | ShoreDay";
const description = "Cam, the founder of ShoreDay, writes about Nassau cruise days. Find guides to beach walks, family stops, cash, ship times and planning tools.";
export const metadata = pageMetadata(title, description, "/author/cam");

export default function CamProfile() {
  return (
    <main className="home marketing guide-page">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: GUIDE_AUTHOR.url,
        name: title,
        mainEntity: GUIDE_AUTHOR,
      }} />
      <BreadcrumbSchema title="Guides by Cam" path="/author/cam" />
      <div className="guide-hero">
        <Link className="author-link" href="/">← ShoreDay</Link>
        <h1>Cam’s Nassau cruise guides</h1>
        <p className="guide-intro">
          Cam founded ShoreDay to help cruise passengers decide what fits in a few
          hours ashore. Cam writes about the decisions that shape a Nassau port day,
          from how far the kids can walk to when to leave lunch for the pier.
        </p>
        <Link className="author-link" href="/about">About ShoreDay and how to reach Cam →</Link>
      </div>
      <GuideLinks />
    </main>
  );
}
