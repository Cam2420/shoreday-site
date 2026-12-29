import Image from "next/image";
import Link from "next/link";
import HomeAnalytics from "./HomeAnalytics";
import GuestProof from "@/components/marketing/GuestProof";
import HomeFaq from "./HomeFaq";
import StickyWhatsAppCta from "./StickyWhatsAppCta";
import ShoreDayWordmark from "@/components/brand/ShoreDayWordmark";
import { WHATSAPP_QR_SRC } from "@/lib/whatsapp";
import WhatsAppCta from "./WhatsAppCta";
import WhatsAppShare from "./WhatsAppShare";
import ChatPreview, { ChatCard } from "@/components/marketing/ChatPreview";
import { OfferSchema } from "@/components/marketing/StructuredData";
import GuideLinks from "@/components/marketing/GuideLinks";
import MemberPerkFilm from "@/components/marketing/MemberPerkFilm";
import ExploreNassau from "@/components/directory/ExploreNassau";
import { CRUISE_LINE_COPY } from "@/data/cruise-lines";
import { PURCHASER_APP_ACCESS_COPY } from "@/data/shoreday";
import { pageMetadata } from "@/lib/seo";
import "./home.css";
import "./marketing.css";

export const metadata = pageMetadata(
  "Nassau Cruise Port Day Plan | ShoreDay",
  "Your Nassau day in one WhatsApp chat: a personal plan, offline PDF, photo answers and voice notes. $9.99 once for your whole group.",
  "/",
);

const FEATURES = [
  {
    type: "photo",
    icon: "📸",
    title: "A little curious? Send a picture.",
    copy: "Send a menu, price board or recognizable landmark. Get help understanding what’s in front of you.",
  },
  {
    type: "voice",
    icon: "🗣️🎙️",
    title: "Hands full? Just say the word.",
    copy: "Send a voice note and get one back. You can also ask ShoreDay to reply in voice.",
  },
  {
    type: "location",
    icon: "📍",
    title: "Your next stop? Just ask.",
    copy: "Ask for an ATM, pharmacy or beach. Get a Google Maps link for directions, hours and reviews.",
  },
  {
    type: "countdown",
    icon: "⏳",
    title: "Time to explore or time to head back?",
    copy: "Ask for your leave-by time, back-at-pier target and exact time left. Your ship’s clock comes first.",
  },
] as const;

export default function Home() {
  return (
    <div className="home marketing home-offer-preview" id="top">
      <HomeAnalytics />
      <OfferSchema />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <Link href="/" className="logo">
          <Image src="/logo_transparent.png" width={28} height={36} alt="" />
          <ShoreDayWordmark />
        </Link>
        <Link href="/things-to-do-in-nassau" className="header-guide">
          Explore Nassau
        </Link>
        <a className="header-guide" href="#price">Pricing</a>
        <WhatsAppCta surface="home_header" className="nav-cta" />
      </header>
      <main id="content">
        <section className="hero" aria-labelledby="home-title">
          <div className="hero-media">
            <Image
              src="/images/shoreday/nassau/hero-nassau-aerial.webp"
              alt="Nassau harbor and the turquoise coastline beside the cruise port"
              fill
              sizes="(max-width: 760px) 100vw, 1240px"
              loading="eager"
              fetchPriority="high"
              quality={40}
            />
            <div className="hero-scrim" />
          </div>
          <div className="hero-inner">
            <div className="hero-text-content">
              <p className="hero-eyebrow">
                Your Nassau day. One chat away.
              </p>
              <h1 id="home-title">First-time cruiser? See what fits in your Nassau port day.</h1>
              <p className="hero-human">
                Get a personal plan around your interests, budget and ship’s
                all-aboard time.
              </p>
              <div className="hero-cta-stack">
                <WhatsAppCta surface="home_hero" className="hero-primary-cta">
                  Plan my day in WhatsApp
                </WhatsAppCta>
                <p className="hero-offer-price"><strong>$9.99 once for your whole group.</strong></p>
                <p className="hero-offer-detail">
                  Your plan + offline Playbook + chat help through your port day. <span lang="es">Se habla español.</span>
                </p>
                <p className="hero-offer-detail">Free to ask how it works.</p>
              </div>
              <p className="hero-offer-terms">
                One WhatsApp number · One Nassau port call. Activities, food and rides cost extra.
              </p>
              <p className="hero-offer-terms">
                Automated replies. Type HUMAN for Cam, our founder, daily 12–5 PM ET.
              </p>
            </div>
            <aside className="port-control" aria-labelledby="hero-offer-title">
              <h2 id="hero-offer-title" className="port-control-kicker">Example WhatsApp plan</h2>
              <Image
                className="plan-preview"
                src="/images/shoreday/chat/example-plan.png"
                width={574}
                height={434}
                sizes="(max-width: 375px) 76vw, 360px"
                loading="eager"
                alt="Example plan. Walk to Junkanoo Beach at 9:30 AM. Leave the last stop by 3 PM to reach the pier by 3:30 PM for a 4:30 PM all-aboard."
              />
              <a href="#one-chat" className="text-link">
                Take a look inside the chat ↓
              </a>
            </aside>
          </div>
        </section>
        <div className="cruise-fit">
          <p><strong>Been to Nassau before?</strong> Tell us what you’d skip this time and what you missed last time.</p>
          <p>{CRUISE_LINE_COPY}</p>
          <small>Independent. Not affiliated with any cruise line.</small>
        </div>

        <section
          className="story-section one-chat-section"
          id="one-chat"
          aria-labelledby="one-chat-title"
        >
          <div className="story-copy">
            <div className="one-chat-intro">
              <p className="section-kicker">
                A day that fits you. Help that goes with you.
              </p>
              <h2 id="one-chat-title">ShoreDay Concierge</h2>
              <p className="section-lead">
                Your Nassau cruise port day plan, saved in one WhatsApp chat. A
                personal plan and offline PDF before you step off. Photo answers
                and voice notes when you’re connected ashore.
              </p>
            </div>
            <ol className="chat-benefits">
              <li>
                <span>01</span>
                <div>
                  <h3>Tell us what makes a good day in WhatsApp chat.</h3>
                  <p>
                    Beach time, Bahamian food or a little exploring? ShoreDay
                    shapes your plan around your interests, budget and ship’s time.
                  </p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>A local question? Just ask.</h3>
                  <p>
                    Find a lunch spot, understand a menu or explore tour options.
                    Send a message, photo or voice note for help with your next move.
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Plans change. Keep the conversation going.</h3>
                  <p>
                    Want another stop or need to head back? Ask your concierge
                    for help adjusting your day around your ship’s all-aboard time
                    or access your offline PDF in chat.
                  </p>
                </div>
              </li>
            </ol>
            <WhatsAppCta surface="home_one_chat" className="wa-button" />
            <p className="section-note">
              If your ship skips Nassau, this plan won’t fit your trip. Your ship’s official all-aboard time is final.
            </p>
          </div>
          <ChatPreview />
        </section>

        <GuestProof />

        <section
          className="feature-section section-wrap"
          aria-labelledby="features-title"
        >
          <div className="section-heading">
            <p className="section-kicker">See what the chat can do</p>
            <h2 id="features-title">Ask it anything in port.</h2>
            <p>
              Menus, directions, time checks. One place for the questions that
              come up.
            </p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <article className="feature-card" key={f.type}>
                <div className="feature-copy">
                  <span className="feature-icon" aria-hidden="true">
                    {f.icon}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.copy}</p>
                </div>
                <ChatCard type={f.type} />
              </article>
            ))}
          </div>
        </section>

        <section className="member-perk section-wrap" id="member-perk" aria-labelledby="member-perk-title">
          <div>
            <p className="section-kicker">Included with ShoreDay WhatsApp Concierge</p>
            <h2 id="member-perk-title">Enjoy 15% off Nassau’s clear boat + swimming pigs tour</h2>
            <p>
              <strong>
                Your 15% member code arrives in WhatsApp chat after ShoreDay Concierge checkout.
              </strong>
            </p>
            <p>
              Our local partner <em>Clear Boat Bahamas</em> operates the clear boat flagship excursion,
              about a 5-minute walk from the cruise pier. 👣📍Elizabeth on Bay Plaza
            </p>
          </div>
          <div className="perk-media">
            <MemberPerkFilm />
            <WhatsAppCta
              surface="home_member_perk"
              className="wa-button"
              message="Hi ShoreDay, I want the Clear Boat Bahamas member deal"
            >
              Plan my day in WhatsApp
            </WhatsAppCta>
            <p className="text-center text-sm">
              <em>Get your discount code with ShoreDay Concierge for <span className="whitespace-nowrap">$9.99 per group.</span></em>
            </p>
            <a className="text-link" href="https://clearboatbahamas.com/tour-schedule/" target="_blank" rel="noopener sponsored">
              See tour times
            </a>
            <p className="section-note">
              Tours are booked and operated by Clear Boat Bahamas and are subject to
              their availability, schedule, weather and terms. The code doesn’t
              reserve a seat. Clear Boat Bahamas is a ShoreDay partner; ShoreDay
              earns a commission on bookings.
            </p>
          </div>
        </section>

        <section className="tours" aria-labelledby="tours-title">
          <Image
            src="/swimmingpig_bird.jpg"
            alt=""
            fill
            sizes="(max-width: 1150px) 94vw, 1080px"
            className="tours-photo"
            loading="lazy"
          />
          <div className="viator-text">
            Excursions via <span>Viator</span>, a Tripadvisor company
          </div>

          <h2 id="tours-title">Nassau port day a few weeks away? Add a Tour</h2>
          <div className="cta-button-group">
            <a
              href="https://vi.me/s/shoredayapp"
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="tours-btn"
              data-analytics-event="excursion_click"
              data-analytics-surface="home_excursions_cta"
            >
              Browse More Nassau Tours
            </a>
          </div>
          <p className="affiliate-disclosure">
            Disclosure: ShoreDay may earn a commission if you book through a
            Viator link.
          </p>
        </section>

        <section
          className="how-section section-wrap"
          id="whatsapp"
          aria-labelledby="how-title"
        >
          <div className="section-heading">
            <p className="section-kicker">Choose your day with confidence</p>
            <h2 id="how-title">Walk off the ship with a plan.</h2>
            <p className="section-lead">
              Before you pay for a three-hour tour, ask how much time you’ll spend at the stop you care about.
              If all you want is a swim at Junkanoo Beach and lunch, plan around those two stops.
            </p>
          </div>
          <ol className="how-grid">
            <li>
              <span>01</span>
              <h3>Message ShoreDay</h3>
              <p>It’s free to look around and ask how it works.</p>
            </li>
            <li>
              <span>02</span>
              <h3>Get your plan</h3>
              <p>
                Pay once for your group. Send your ship, date, all-aboard time
                and what your group enjoys.
              </p>
            </li>
            <li>
              <span>03</span>
              <h3>Take Nassau with you</h3>
              <p>
                Save your plan and PDF. Come back to the chat with questions
                through your port day.
              </p>
            </li>
          </ol>
          <div className="how-action">
            <WhatsAppCta surface="home_whatsapp" className="wa-button" />
            <Image
              src={WHATSAPP_QR_SRC}
              width={112}
              height={112}
              alt="Scan to open ShoreDay in WhatsApp"
            />
            <p>
              On a computer?
              <br />
              Scan with your phone.
            </p>
          </div>
        </section>

        <ExploreNassau />
        <section className="price" id="price" aria-labelledby="price-title">
          <div className="price-head">
            <p className="section-kicker">One group. One Nassau port call.</p>
            <h2 id="price-title">$9.99 once. Your whole group.</h2>
            <p className="price-anchor">
              In our example, one beach chair costs $10–$15. For $9.99, your whole group gets a plan timed to your ship.
            </p>
            <p className="price-lead">
              One payment. One WhatsApp number. Food, rides and tours are paid
              separately.
            </p>
          </div>
          <div className="price-columns">
            <div className="wa-included">
              <h3 className="wa-included-title">Inside your chat</h3>
              <ul className="wa-included-list">
                <li>A plan shaped around your ship, group and budget.</li>
                <li>A 17-page offline PDF kit.</li>
                <li>
                  15% off ShoreDay’s flagship excursion, the Clear Boat Bahamas
                  clear boat + swimming pigs tour. Partner offer listed since November 2026.
                </li>
                <li>Photo, video, PDF and voice-note questions.</li>
                <li>Spanish answers available.</li>
                <li>Help through the end of your Nassau port day.</li>
                <li>
                  Automated replies any time during access. Human help daily 12–5 PM ET.
                </li>
              </ul>
            </div>
            <div className="wa-included price-isnt">
              <h3 className="wa-included-title">Before you buy</h3>
              <p>
                Free to message first. Full refund before your personalized plan
                is sent.
              </p>
              <p>
                After delivery, non-refundable unless ShoreDay fails to provide
                the described service.
              </p>
              <p>
                Planning guidance, with estimated times and recommendations.
                Your ship’s official all-aboard time is final.
              </p>
              <p>Pay through a Stripe link in WhatsApp. Enter your card details on the payment page. ShoreDay doesn’t store your full card number.</p>
              <Link href="/concierge-terms" className="text-link">
                Read the Concierge Terms →
              </Link>
            </div>
          </div>
          <div className="price-cta">
            <p className="founder-note">
              <Link href="/about" className="text-link">About ShoreDay</Link><br />
              Cam founded ShoreDay to help your group choose what fits between stepping off the ship in Nassau and getting back to the pier.
              Type <strong>HUMAN</strong> in WhatsApp to reach Cam daily from 12–5 PM ET.
            </p>
            <WhatsAppCta surface="home_pricing" className="wa-button">Get my plan – $9.99</WhatsAppCta>
          </div>
          <aside className="partner-details" aria-label="ShoreDay app and tour partners">
            <p><a href="https://apps.apple.com/us/app/id6761083487">US App Store</a>
              <strong>5 out of 5 from 2 ratings</strong>
              For the separate ShoreDay app, as of December 28, 2026. <a href="#app">See both app stores</a>
            </p>
            <p><a href="#member-perk">Clear Boat Bahamas</a>
              <strong>15% off the clear boat tour</strong>
              Partner offer listed since November 2026.
            </p>
            <p><a href="#tours-title">Viator</a>
              <strong>A Tripadvisor company</strong>
              ShoreDay may earn a commission on tour bookings.
            </p>
          </aside>
        </section>
        <GuideLinks labels={{
          "nassau-cash-or-card": "Cash or card? Budget for taxis, food and extras",
          "nassau-all-aboard-time": "See how the timing works",
          "is-nassau-worth-getting-off-the-ship": "Find your reason to step ashore",
        }} />
        {/* Keep the optional tour offer and its affiliate disclosure together. */}
        <HomeFaq />
        <aside className="wa-share" aria-labelledby="wa-share-title">
          <p className="section-kicker">For your cruise buddy</p>
          <h3 id="wa-share-title">
            Don&rsquo;t let your cruise buddy wing Nassau.
          </h3>
          <p className="wa-share-lead">
            Send them ShoreDay: a plan built around their ship&rsquo;s
            all-aboard time.
          </p>
          <WhatsAppShare />
          <p className="wa-share-qr-label">Or let them scan this</p>
          <div className="wa-share-qr">
            <img
              src={WHATSAPP_QR_SRC}
              alt="QR code that opens ShoreDay on WhatsApp"
              width={150}
              height={150}
              loading="lazy"
              decoding="async"
            />
          </div>
        </aside>

        {/* Purchaser app access is not included until it has been verified. */}
        <section className="app-cta" id="app" aria-labelledby="app-title">
          <div className="app-cta-copy">
            <p className="section-kicker">Prefer the app instead?</p>
            <h2 id="app-title">What about the ShoreDay app?</h2>
            <p>
              {PURCHASER_APP_ACCESS_COPY} It is separate from your WhatsApp concierge. Your
              chat plan does not automatically transfer into the app.
            </p>
            <ul className="app-feature-list">
              <li>Separate iOS and Android app</li>
              <li>No extra app needed for the WhatsApp concierge</li>
            </ul>
            <Link href="/nassau-cruise-app" className="text-link">
              How the app and chat fit together →
            </Link>
            <div className="app-actions">
              <p className="app-actions-label">Get the app</p>
              <div className="app-buttons">
                <a
                  href="https://apps.apple.com/app/id6761083487"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-badge"
                  data-analytics-event="app_store_click"
                  data-analytics-store="apple"
                  data-analytics-surface="home_app_badges"
                >
                  <img
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt="Download on the App Store"
                    width={135}
                    height={40}
                    loading="lazy"
                  />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.vmamanagement.shoreday"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-badge"
                  data-analytics-event="app_store_click"
                  data-analytics-store="google"
                  data-analytics-surface="home_app_badges"
                >
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                    alt="Get it on Google Play"
                    width={135}
                    height={40}
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="app-cta-shots">
            <Image
              className="app-shot app-shot-front"
              src="/images/shoreday/app/itinerary.webp"
              alt="ShoreDay app itinerary screen"
              width={300}
              height={650}
              sizes="(max-width: 600px) 55vw, 300px"
              loading="lazy"
              decoding="async"
            />
            <Image
              className="app-shot app-shot-back"
              src="/images/shoreday/app/ship-alert.webp"
              alt="ShoreDay app head-back reminder screen"
              width={300}
              height={650}
              sizes="(max-width: 600px) 55vw, 300px"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

      </main>
      <footer>
        <div className="footer-links">
          <Link href="/about">About ShoreDay</Link>
          <Link href="/shoreday-vs-shore-excursions">ShoreDay vs. a ship excursion</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/concierge-terms">Concierge Terms</Link>
          <a href="mailto:support@shoredayapp.com">support@shoredayapp.com</a>
        </div>
        <p className="footer-note">
          Independent planning service, not affiliated with any cruise line.
        </p>
        <p>Cam founded ShoreDay to help cruise passengers make the most of a few hours in Nassau.</p>
        <p><a href="#member-perk">Clear Boat Bahamas</a> · Partner offer listed since November 2026.</p>
        <p>&copy; 2026 VMAManagement LLC - ShoreDay. All rights reserved.</p>
      </footer>

      <StickyWhatsAppCta />
    </div>
  );
}
