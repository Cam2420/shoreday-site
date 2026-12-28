import type { Guide } from "./guides";
export type ShipGuide = Guide & {
  ship: string;
  line: string;
  sourceUrl: string;
  sourceLabel: string;
  sourceNote: string;
};
export const SHIP_GUIDES: ShipGuide[] = [
  {
    ship: "Wonder of the Seas",
    line: "Royal Caribbean",
    slug: "wonder-of-the-seas-nassau",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:29Z",
    title: "Wonder of the Seas Nassau Itinerary | ShoreDay",
    description:
      "Plan your Wonder of the Seas Nassau itinerary around your ship’s all-aboard time, group and budget. $9.99 once for your whole group.",
    keyword: "wonder of the seas nassau itinerary",
    h1: "Your Wonder of the Seas Nassau itinerary, at your pace.",
    eyebrow: "For Wonder of the Seas passengers",
    intro:
      "Build your Wonder of the Seas Nassau itinerary from the all-aboard time for your sailing. Share your Nassau date, group and interests, then choose a day that fits.",
    sourceUrl:
      "https://www.royalcaribbean.com/cruises?country=USA&search=ship%3AWN&shipCode_WN=true",
    sourceLabel: "Royal Caribbean’s Wonder of the Seas itineraries",
    sourceNote:
      "Royal Caribbean lists short round trips from Miami that pair Nassau with Perfect Day at CocoCay. Itineraries vary by sailing.",
    sections: [
      {
        title: "How should Nassau fit beside your CocoCay day?",
        paragraphs: [
          "If your booking includes CocoCay, decide whether Nassau should feel different. Local food or a heritage stop may suit you better than another beach-focused day.",
          "Royal Caribbean’s published Wonder itineraries include Nassau and CocoCay on short Miami sailings. Check the order in your own booking before choosing Nassau activities.",
          "ShoreDay plans Nassau only. It does not plan your CocoCay visit.",
          "Ask everyone what they’d miss if you sailed right past Nassau. If the answers are “Bahamian food” and “a little history,” you have two good reasons to go ashore. The question is which one deserves the best hour of your morning. Give it that hour and let the other stop depend on how the day goes.",
          "If CocoCay comes first, wait until that evening to settle the question. The person who wanted two full days on the sand may be ready for a museum. If Nassau comes first, check what you’ve already booked for the following day before paying for similar activities here.",
        ],
      },
      {
        title: "Which walk would you pick from the port?",
        paragraphs: [
          "For history, start with Vendue House. It houses the Pompey Museum of Slavery and Emancipation. Nassau Cruise Port estimates a six-minute walk from the port. Check the museum’s hours for your date and give yourself 45 minutes to an hour to take in the exhibits. If history is why you came, leave that time open even if the walk takes longer.",
          "For food, decide whether you want to try one dish near the ship or sit down for a long lunch at Arawak Cay. The port estimates about 30 minutes on foot to the Fish Fry. Allow for the walk in both directions, a wait for a table and the time it takes to cook your order.",
          "Those two walks start at the port. If you decide to do both stops, check the route from Vendue House to the restaurant you’ve chosen. A walking estimate from the ship won’t tell you how long that stretch takes.",
        ],
        source: {
          label: "See Nassau Cruise Port’s guide to Vendue House and the Fish Fry",
          url: "https://nassaucruiseport.com/destination/top-attractions/",
        },
      },
      {
        title: "Which Wonder of the Seas time should I send?",
        paragraphs: [
          "Send the all-aboard time your ship gives you for your Nassau date. A published departure time is a different deadline.",
          "Don’t carry a CocoCay return time over to Nassau. Give ShoreDay the date and all-aboard time for this specific port call.",
          "Your assigned berth and route ashore can vary. Ask onboard for your pier and follow the ship’s instructions.",
          "Write down the name of the place where your walk through town starts. Then time the walk from Wonder’s gangway to that point. You’ll have a better idea of how much of your return you still have ahead of you when you first see the port. Build in extra time for lines on the way back.",
        ],
      },
      {
        title: "Could we fit a museum and lunch into three hours?",
        paragraphs: [
          "Suppose you reach the street at 10 AM and want to be back at the same gate by 1 PM. You’ve already allowed time after 1 for the rest of the journey to Wonder. Give yourself 15 minutes to get to the museum, an hour inside and 15 minutes to reach a nearby lunch spot. It’s now 11:30.",
          "An hour at the table takes you to 12:30. If the walk back takes 15 minutes, you have 15 minutes to spare. A half-hour wait to be seated would put you past your target. Ask about the wait on arrival and have a quicker place in mind on the way back.",
          "Change just the restaurant and the whole morning changes. For a long lunch at the Fish Fry, start by walking straight there. On the same three-hour outing you could budget an hour for the round trip on foot, 90 minutes for the meal and 30 minutes for delays. Check opening hours before leaving the ship.",
        ],
      },
      {
        title: "A Nassau day that complements this sailing",
        paragraphs: [
          "Choose local food and heritage if your group wants a change from beach time. Choose beach and water if that is what you enjoy.",
          "Share whether you want a shorter outing or more time ashore. The plan works backward from all-aboard and includes a leave-by time.",
          "Send a menu photo while connected. Or ask for a voice reply when you’d rather talk than type.",
          "If some people would rather swim, give each adult party a plan that works on its own. One group might go to Junkanoo Beach while the other visits Vendue House. Agree on a specific meeting place for lunch, a time to stop waiting and what each group will do if the other misses it.",
        ],
      },
      {
        title: "What should we agree on before splitting up?",
        paragraphs: [
          "Pick a meeting point everyone can recognize from a photograph. “Outside the front door of our restaurant at 11:30” is easier to act on than “somewhere along the waterfront around lunch.” Give each group the name, street and a picture or map pin they can open offline.",
          "Decide who will pay for each outing. If one person has all the cash and heads to the beach, the others need a way to pay for museum admission and their own trip back. Make sure each group can reach Wonder independently if a phone dies.",
          "Finally, agree on one change everyone can make without waiting for a reply. For example, if the museum is closed, the walkers can visit Parliament Square and keep the lunch meeting. The swimmers don’t have to leave the beach early to find them.",
        ],
      },
    ],
    faq: [
      {
        q: "Is ShoreDay included with my Royal Caribbean cruise?",
        a: "No. ShoreDay is an independent $9.99 planning service for your group and is not affiliated with Royal Caribbean.",
      },
      {
        q: "Does every Wonder Nassau call have the same all-aboard time?",
        a: "Use your own sailing’s onboard instructions. Don’t infer all-aboard from a different date or a published departure time.",
      },
      {
        q: "Can ShoreDay plan CocoCay too?",
        a: "No. This service covers one Nassau port call. Your separate island day is outside that scope.",
      },
    ],
    related: [
      "nassau-all-aboard-time",
      "is-nassau-worth-getting-off-the-ship",
      "nassau-cash-or-card",
    ],
  },
  {
    ship: "Disney Wish",
    line: "Disney Cruise Line",
    slug: "disney-wish-nassau",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:29Z",
    title: "Disney Wish Nassau Itinerary | ShoreDay",
    description:
      "Plan your Disney Wish Nassau itinerary with children’s ages, walking preferences and return time in mind. $9.99 once for your whole group.",
    keyword: "disney wish nassau itinerary",
    h1: "Your Disney Wish Nassau itinerary, built for your group.",
    eyebrow: "For Disney Wish passengers",
    intro:
      "Start your Disney Wish Nassau itinerary with your family’s pace and the ship’s all-aboard time. Share children’s ages, stroller needs and your preferred amount of walking.",
    sourceUrl:
      "https://disneycruise.disney.go.com/en-gb/featured/3-vacations-in-1/",
    sourceLabel: "Disney Cruise Line’s Disney Wish sailings",
    sourceNote:
      "Disney describes three- and four-night Wish sailings from Port Canaveral, visiting Nassau and Castaway Cay on most sailings.",
    sections: [
      {
        title: "Should we do another beach day in Nassau?",
        paragraphs: [
          "If Castaway Cay is on your booking, decide whether you want another beach or a different Nassau day. Either choice can work for your group.",
          "Disney describes Nassau and Castaway Cay on most three- and four-night Wish sailings from Port Canaveral. Your own booking controls which ports you visit.",
          "A local-food or heritage focus offers a different day shape. ShoreDay’s planning help covers Nassau, not Castaway Cay.",
          "Try asking the children what they’d like to bring back to Disney Wish. A picture of something they’ve never seen? A chocolate bar they helped make? A bucket full of beach stories? The child who picks chocolate has given you a good reason to look at downtown Nassau before you pack the swim bag.",
          "For a short sailing, look at the two mornings together. If you have an early start planned at Castaway Cay tomorrow, a late breakfast and a short walk today may suit your family. If the children have been talking about swimming since you left home, decide how long they’ll want in the water before adding anything else.",
        ],
      },
      {
        title: "Do we need to book a chocolate workshop?",
        paragraphs: [
          "At Graycliff Chocolatier, buying a treat at the boutique and making chocolate in a class are different visits. A shop stop lets you choose something and head back when the youngest is ready. The chocolate-making experience takes you through the process from cocoa beans to a finished bar and gives you time to make your own.",
          "Check which experience you’re looking at before telling the children they’ll get to make a bar. Ask the venue about minimum ages, whether an adult must book a spot alongside each child, how early to arrive and when the class finishes. Confirm availability directly for the day Disney Wish is in Nassau.",
          "Ask for the price for everyone who needs a ticket. If two children want to take part and two adults want to watch, what would the four of you pay? Can the other adult take a younger child to the shop and meet you afterward? Those answers can settle the choice before anyone gets attached to it.",
        ],
        source: {
          label: "Compare the boutique and chocolate experiences at Graycliff",
          url: "https://www.graycliff.com/graycliff-chocolatier/",
        },
      },
      {
        title: "What can the children spot on a short walk?",
        paragraphs: [
          "Give a child who likes to explore something to look for on a short walk. At Parliament Square, ask them to spot the pink buildings. Near the south end, see if they can find a building with eight sides. The public library building used to be a jail. Ask what they think the rooms looked like before there were books.",
          "If one child wants to draw the building and the other is ready to move on, take a picture from the spot they chose. They can finish the drawing on the ship. That gives the older child something of their own to do while a younger sibling rests.",
        ],
        source: {
          label: "Read about Parliament Square and the old jail in the port’s guide",
          url: "https://nassaucruiseport.com/destination/top-attractions/",
        },
      },
      {
        title: "How can we leave room for younger children?",
        paragraphs: [
          "Ask for one main activity with room for breaks. Tell ShoreDay your children’s ages and how much walking you want.",
          "For a stroller, ask venues about access before committing. A plan is not confirmation that every stop is step-free.",
          "An adult uses the chat for the group. You can send a voice note when your hands are full.",
        ],
      },
      {
        title: "Which time matters on Disney Wish?",
        paragraphs: [
          "Use the Nassau all-aboard time from your ship’s instructions. Share it with ShoreDay alongside your Nassau date.",
          "Pick a back-at-pier target first, then subtract the return trip to find leave-by. Don’t use your Castaway Cay schedule for Nassau.",
          "Save your plan and download the PDF while connected. New questions ashore need internet.",
          "Your family may have an earlier deadline of its own. If you’ve promised to be back for a favorite activity aboard Disney Wish, find out where it starts and how early you want to be there. Allow time to get from the gangway to your room, put away bags and reach the activity.",
        ],
      },
      {
        title: "Can we fit a class in before an afternoon aboard?",
        paragraphs: [
          "Imagine you want to be at an onboard activity at 2 PM. You’d like half an hour aboard to get ready, so you aim to step back onto Disney Wish by 1:30. In this example, allow another 30 minutes to get from the street entrance through the port to the gangway. That puts you at the entrance by 1.",
          "If you’ve allowed 25 minutes to reach the port from your activity and another 15 for a bathroom stop and delays, you need to leave the venue by 12:20. A class ending at 12:30 misses that target even if you walk out the minute it ends. Pick an earlier session or save the class for another visit.",
          "These are example allowances. Use your own walking pace and leave extra room for queues. Compare the result with the return plan based on the ship’s official all-aboard time. Keep whichever requires you to leave sooner.",
        ],
      },
      {
        title: "What if we miss the start of our booking?",
        paragraphs: [
          "Check the late arrival and cancellation terms before you pay. If you get off the ship late, contact the venue and ask what’s possible. A later class may be available, but run its finish time through the same calculation before accepting it.",
          "Agree on a small backup treat in advance. You might each choose one chocolate at the boutique if it’s open, then head back for lunch. Tell the children exactly what they can still choose. That’s an easier conversation to have at breakfast than outside the door of a class that’s already started.",
        ],
      },
    ],
    faq: [
      {
        q: "Is this a Disney Port Adventure?",
        a: "No. ShoreDay is independent planning guidance and is not affiliated with Disney Cruise Line. Tours are optional and paid separately.",
      },
      {
        q: "Can we plan for children of different ages?",
        a: "Share each child’s age, your budget, stroller needs and walking preferences. A parent or adult plans through one WhatsApp number.",
      },
      {
        q: "Can we leave Nassau early and return to the ship?",
        a: "Ask for a shorter outing based on the day you want. Follow your ship’s access and all-aboard instructions.",
      },
    ],
    related: [
      "nassau-cruise-with-kids",
      "nassau-all-aboard-time",
      "nassau-cruise-port-walking-distance",
    ],
  },
  {
    ship: "MSC Seaside",
    line: "MSC Cruises",
    slug: "msc-seaside-nassau",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:29Z",
    title: "MSC Seaside Nassau Itinerary | ShoreDay",
    description:
      "Shape your MSC Seaside Nassau itinerary around local food, a walk or a beach and your ship’s return time. $9.99 once for your whole group.",
    keyword: "msc seaside nassau itinerary",
    h1: "Your MSC Seaside Nassau itinerary, in one chat.",
    eyebrow: "For MSC Seaside passengers",
    intro:
      "Build your MSC Seaside Nassau itinerary from the ship’s all-aboard time, your budget and what you enjoy. Keep your Nassau plan separate from any Ocean Cay day on your booking.",
    sourceUrl: "https://www.msccruisesusa.com/destinations/caribbean",
    sourceLabel: "MSC Cruises’ Caribbean destinations and ships",
    sourceNote:
      "MSC lists Seaside among its Caribbean ships, and Nassau and Ocean Cay among its destinations. This does not confirm the route for your sailing; check your own booking.",
    sections: [
      {
        title: "How is Nassau different from an Ocean Cay stop?",
        paragraphs: [
          "Treat Nassau as its own port day with its own return deadline. If Ocean Cay is on your booking, use Nassau for the day shape you prefer.",
          "MSC lists Nassau and Ocean Cay among its Caribbean destinations. Routes and port order depend on the sailing you booked.",
          "Choose local food, heritage, a downtown loop or beach time. ShoreDay covers Nassau only, not Ocean Cay.",
          "If you’re saving the beach for Ocean Cay, ask the group to choose between two Nassau mornings. Would you rather watch flamingos at Ardastra Gardens or walk into town for a look at Parliament Square and lunch? The first choice gives you a reason to leave at a particular hour. The second lets you finish breakfast at your own pace.",
          "Check which port comes first. If you have an early outing the day before Nassau, ask everyone how they feel about a second early start. It’s easier to move a walk through town than to move a scheduled presentation.",
        ],
      },
      {
        title: "Can we see the flamingos at Ardastra Gardens?",
        paragraphs: [
          "Start with the visitor schedule for the day MSC Seaside calls at Nassau. Check that the gardens are open, find the flamingo presentation you’d like to see and check the last admission time. Ask the venue if the program has changed before making a special trip. A ticket to enter the grounds and time to see a particular presentation are two different things.",
          "Nassau Cruise Port estimates about 35 minutes on foot to the gardens. Walking both ways could take 70 minutes before you’ve seen a single bird. For a visit of 90 minutes, that brings the outing to two hours and 40 minutes before any delays or breaks. A party that prefers short walks may want a ride in both directions.",
          "Ask where to pick up the return taxi and how to arrange it. A short drive can still mean a long wait for a car with room for everyone. If your group needs two cars, give both drivers the destination and agree where the group will meet at the entrance.",
        ],
        source: {
          label: "Check Ardastra’s visitor hours and presentation times",
          url: "https://ardastra.com/visitor-registration/",
        },
      },
      {
        title: "What should we send before our Seaside visit?",
        paragraphs: [
          "Send your Nassau date and the all-aboard time supplied by your ship. Include your group, budget and walking preferences.",
          "If your booking changes, send the updated Nassau details. A departure time on a general itinerary is not your all-aboard time.",
          "Your berth is not assumed. Follow your ship’s instructions for leaving and returning to the pier.",
          "If a change moves Nassau to another day of the week, check the opening hours again. If the date stays the same and the arrival time changes, check whether you can still reach the presentation. Keep the original return deadline unless the ship tells you it has changed too.",
        ],
      },
      {
        title: "How early do we need to leave the port?",
        paragraphs: [
          "Suppose you’ve confirmed an 11 AM presentation and want to be inside by 10:40. Give yourself 15 minutes for admission, so aim to reach the entrance at 10:25. Allow 25 minutes to find a ride and make the trip. In this example you need to be outside the port looking for a car by 10.",
          "If you reach the street at 10:20, ask what you could still enjoy at the gardens without the presentation. Waiting for a later show might take up the time you set aside for lunch or the ride home. Check the end of the outing before you buy your tickets.",
          "For a shorter morning, start at Parliament Square. Look for the pink buildings and walk toward the old library. Pick a place for lunch on the way back so anyone who’s finished sightseeing can sit down while the others take a last look around.",
        ],
        source: {
          label: "Compare the walks to the gardens and Parliament Square in the port’s guide",
          url: "https://nassaucruiseport.com/destination/top-attractions/",
        },
      },
      {
        title: "How do we keep the whole day together?",
        paragraphs: [
          "Use one WhatsApp conversation for the plan, offline kit and questions. Ask about a menu or nearby place when connected.",
          "Prefer Spanish? Write in Spanish. Prefer speaking? Send a voice note or ask ShoreDay to reply in voice.",
          "Download the PDF and play voice notes once while connected. Keep the chat to look back after your visit.",
          "If your group uses two languages, ask for a short version of the plan in each. Keep the street names, meeting point and times identical. Have one person read the times aloud while another checks them against the instructions you received on MSC Seaside.",
        ],
      },
      {
        title: "How do we ask for the same plan in Spanish?",
        paragraphs: [
          "Try this message with your own date and deadline. “Somos seis adultos del MSC Seaside. Queremos visitar los jardines de Ardastra y volver al barco para almorzar. ¿A qué hora debemos salir de los jardines? Incluye tiempo para conseguir dos taxis y caminar desde la entrada del puerto hasta el barco.”",
          "In English, you’re saying that six adults want to visit Ardastra Gardens and return to the ship for lunch. You’re asking when to leave the gardens, allowing time to find two taxis and walk from the port entrance to the ship.",
          "Ask each adult to save the answer that’s easiest for them to read. Include the pickup point, who is riding together and the name of the ship. If one car leaves first, decide whether that group should wait at the port entrance or head straight back aboard. Agree on that detail before you lose sight of each other.",
        ],
      },
    ],
    faq: [
      {
        q: "Is ShoreDay an MSC service?",
        a: "No. It is independent and is not affiliated with MSC Cruises or Nassau Cruise Port.",
      },
      {
        q: "Does the price include everyone in our cabin?",
        a: "The $9.99 covers your planning group using one WhatsApp number for one Nassau port call. It is not a per-person price.",
      },
      {
        q: "Can I use the Nassau plan on Ocean Cay?",
        a: "No. The plan and return timing are specific to Nassau. Use the ship’s separate instructions for Ocean Cay.",
      },
    ],
    related: [
      "nassau-all-aboard-time",
      "nassau-cash-or-card",
      "nassau-cruise-app",
    ],
  },
];
