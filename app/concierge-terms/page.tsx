import { pageMetadata } from "@/lib/seo";
import { BreadcrumbSchema, WebPageSchema } from "@/components/marketing/StructuredData";
import { PORT_DAY_FAQ } from "@/data/shoreday";
import FaqList from "@/components/marketing/FaqList";
import "../legal.css";

const title = "ShoreDay Nassau Concierge — Terms";
const description =
  "See what $9.99 covers for your group on one Nassau port call, when you can get a refund and how to reach ShoreDay in WhatsApp.";
export const metadata = pageMetadata(title, description, "/concierge-terms");

export default function ConciergeTerms() {
  return (
    <main className="legal">
      <WebPageSchema title={title} description={description} path="/concierge-terms" />
      <BreadcrumbSchema title="Concierge Terms" path="/concierge-terms" />
      <h1>ShoreDay Nassau Concierge — Terms</h1>

      <h2>What you get</h2>
      <p>
        A personalized Nassau port-day plan, the offline Nassau Playbook kit, and
        WhatsApp help through the end of your Nassau port day. $9.99 USD one-time,
        per group (one WhatsApp number), for one Nassau port call.
      </p>

      <h2>Refunds</h2>
      <p>
        Full refund any time before your personalized plan is sent to you in
        WhatsApp. Once your plan is delivered, the $9.99 is non-refundable unless
        ShoreDay fails to provide the service described. To request a refund,
        message us in the same WhatsApp chat — please contact us before disputing
        a charge with your bank.
      </p>

      <h2>Independent service</h2>
      <p>
        ShoreDay is an independent planning service, not affiliated with any
        cruise line or the Nassau Cruise Port. Times, prices and recommendations
        are estimates. You are responsible for returning to your ship by its
        all-aboard time.
      </p>

      <h2>Support</h2>
      <p>
        Human help daily 12–5 PM ET in the same WhatsApp chat, or{" "}
        <a href="mailto:support@shoredayapp.com">support@shoredayapp.com</a>. ShoreDay is
        not an emergency service — in an emergency call 919 or 911.
      </p>

      <section className="terms-questions">
        <h2>Planning your day in Nassau</h2>
        <FaqList items={PORT_DAY_FAQ} />
      </section>

      <p>Operated by VMAManagement LLC, Miami, Florida.</p>
    </main>
  );
}
