export const SITE_URL = "https://shoredayapp.com";
export const OFFER =
  "ShoreDay is a $9.99 Nassau port-day plan for cruise passengers. Send your ship, Nassau date and all-aboard time on WhatsApp. An automated assistant builds your day backward from that time, with a 17-page offline PDF kit as backup. A real person available daily 12–5 PM ET.";
export const APP_STORE_URL = "https://apps.apple.com/app/id6761083487";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.vmamanagement.shoreday";
export const MEDIA_PRIVACY_COPY =
  "Our concierge AI reads your photos, videos and voice notes to answer, and doesn’t save them. Like any WhatsApp business chat, the conversation (including what you send) is kept in our support inbox so we can help you, and on your phone.";
export const PURCHASER_APP_ACCESS_COPY =
  "ShoreDay app premium access for the Whatsapp purchaser is coming soon.";
export type Faq = { q: string; a: string };
export const PORT_DAY_FAQ: Faq[] = [
  {
    q: "We only have a few hours in Nassau. Should we just stay on the ship?",
    a: "Pick one thing you’d get off for, like a swim at Junkanoo Beach. Count the walk both ways and the time you want back at the pier. If that leaves you ten minutes in the water, skip the trip. You can ask how ShoreDay works before paying for a plan.",
  },
  {
    q: "Do we have to book an excursion just to get some beach time?",
    a: "No. You can walk to Junkanoo Beach from Nassau Cruise Port. Compare the time you’d actually spend on the sand after transfers with the time you’d have walking there on your own. ShoreDay’s $9.99 covers planning for your group. Chairs, rides and food cost extra.",
  },
  {
    q: "Can I use my plan in Nassau without paying for roaming?",
    a: "Yes. Save the plan and download the 17-page PDF on Wi-Fi before you leave the ship. Play voice notes once to save them for offline use. New WhatsApp replies and map links need Wi-Fi or mobile data. Check Bahamas rates with your carrier before turning on roaming.",
  },
];
export const HOME_FAQ: Faq[] = [
  ...PORT_DAY_FAQ,
  {
    q: "Is this AI, or a person?",
    a: "Both. An automated assistant helps with your plan and questions. Type HUMAN to reach Cam, ShoreDay’s founder, daily from 12–5 PM ET. Cam built ShoreDay to help cruise passengers decide what’s worth doing in the few hours they have in Nassau.",
  },
  {
    q: "What counts as a group?",
    a: "One payment, one WhatsApp number, one group and one Nassau port call. It is $9.99 for the group, not per person.",
  },
  {
    q: "What do I need to send?",
    a: "Your ship, Nassau date, all-aboard time, group and preferred day style. Include your budget, children’s ages and walking preferences.",
  },
  {
    q: "What’s the 17-page PDF?",
    a: "Your offline Playbook kit contains an orientation map, timing worksheet, day shapes and a back-to-ship backup card. Download it before stepping ashore.",
  },
  {
    q: "Can I get a refund?",
    a: "Full refund before your personalized plan is sent. After delivery, it is non-refundable unless ShoreDay fails to provide the described service. Request help in the same chat. See Concierge Terms below.",
  },
  {
    q: "Do I need to download anything?",
    a: "Just WhatsApp, which is free to download if you don’t have it. No separate ShoreDay account or password is needed for the concierge. Download the PDF while connected.",
  },
  {
    q: "Can I send photos or videos?",
    a: "Yes. Send a menu, price board, sign, recognizable landmark, short video or PDF and ask about it. Unclear photos may need more detail.",
  },
  {
    q: "Can I use voice notes?",
    a: "Yes. ShoreDay replies in voice when you send a voice note first or ask for one. You can also write in any language.",
  },
  {
    q: "How are my photos and voice notes handled?",
    a: MEDIA_PRIVACY_COPY,
  },
  {
    q: "Can I keep the chat after my trip?",
    a: "Yes, unless you delete it. The plan, downloaded PDF, voice notes and photos stay in the conversation. Included help runs through the end of your Nassau port day.",
  },
  {
    q: "What if my ship’s times change?",
    a: "Your ship’s official all-aboard time and onboard instructions win. Send the updated time in the chat and ask to adjust your plan.",
  },
  {
    q: "Is the ShoreDay app the same thing?",
    a: `The concierge happens in WhatsApp. ${PURCHASER_APP_ACCESS_COPY} The ShoreDay app is separate; your WhatsApp plan does not automatically transfer into the app.`,
  },
  {
    q: "Can I come back for another Nassau visit?",
    a: "Yes. Open the same chat and start a new port day. Each Nassau port call is a separate $9.99 purchase for your group.",
  },
];
