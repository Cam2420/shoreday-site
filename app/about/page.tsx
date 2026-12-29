import Link from "next/link";
import { GUIDE_AUTHOR } from "@/data/author";
import { SITE_URL } from "@/data/shoreday";
import StructuredData, { BreadcrumbSchema } from "@/components/marketing/StructuredData";
import { pageMetadata } from "@/lib/seo";
import "../home.css";
import "../marketing.css";

const title = "About ShoreDay | Nassau Port Day Planning";
const description = "Cam founded ShoreDay to help cruise passengers plan a few hours in Nassau around their ship’s all-aboard time. See how to reach Cam in WhatsApp.";
export const metadata = pageMetadata(title, description, "/about");

export default function About() {
  return (
    <main className="home marketing guide-page">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: title,
        url: SITE_URL + "/about",
        mainEntity: { ...GUIDE_AUTHOR.worksFor, founder: GUIDE_AUTHOR },
      }} />
      <BreadcrumbSchema title="About ShoreDay" path="/about" />
      <div className="guide-hero">
        <Link className="author-link" href="/">← ShoreDay</Link>
        <h1>Why Cam started ShoreDay</h1>
        <p className="guide-intro">
          Cam founded ShoreDay to help cruise passengers answer one question.
          Can we fit a swim at Junkanoo Beach and lunch at the Fish Fry into our day
          and still get back to the pier with time to spare?
        </p>
        <p className="guide-intro">
          Your group picks the stops. ShoreDay works backward from your ship’s
          all-aboard time to suggest when to leave the last stop and when to be
          back at the pier. <Link className="author-link" href="/#one-chat">See an example plan</Link>
        </p>
        <h2>How to reach Cam</h2>
        <p className="guide-intro">
          An automated assistant builds your plan in WhatsApp. Type <strong>HUMAN</strong> in
          the same chat to reach Cam daily from 12–5 PM ET.
        </p>
        <Link className="author-link" href="/author/cam">Read Cam’s Nassau guides →</Link>
        <p>ShoreDay is operated by VMAManagement LLC.</p>
        <a className="author-link" href="mailto:support@shoredayapp.com">support@shoredayapp.com</a>
      </div>
    </main>
  );
}
