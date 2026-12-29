import type { Faq } from "./shoreday";
import { MEDIA_PRIVACY_COPY, PURCHASER_APP_ACCESS_COPY } from "./shoreday";
export type Guide = {
  slug: string;
  // First publication and most recent editorial revision on main (ISO 8601).
  datePublished: string;
  articleImage?: string;
  dateModified: string;
  title: string;
  description: string;
  h1: string;
  keyword: string;
  eyebrow: string;
  intro: string;
  sections: {
    title: string;
    paragraphs: string[];
    walkingComparison?: boolean;
    source?: { label: string; url: string };
  }[];
  faq: Faq[];
  related: string[];
  timing?: boolean;
  menu?: boolean;
  app?: boolean;
};
export const GUIDES: Guide[] = [
  {
    slug: "nassau-cruise-app",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "Nassau Cruise App: One WhatsApp Chat | ShoreDay",
    description:
      "Your Nassau cruise app can be a WhatsApp chat. Keep your plan, PDF, voice notes and photo answers together. $9.99 once for your whole group.",
    h1: "Your Nassau cruise app is a WhatsApp chat.",
    keyword: "nassau cruise app",
    eyebrow: "Already booked? Start here.",
    intro:
      "Looking for a Nassau cruise app? No new ShoreDay app is needed for the concierge. Your day lives in WhatsApp: your plan, offline PDF and the questions along the way.",
    sections: [
      {
        title: "What do I get in the chat?",
        paragraphs: [
          "A personal plan, a 17-page offline PDF and answers through your Nassau port day. Everything sits in one conversation.",
          "Send your ship, Nassau date and all-aboard time. Add your group, children’s ages, budget and preferred pace.",
          "Ask to change the plan when your day changes. Want a beach after lunch? Ask whether it fits before your leave-by time.",
          "If you already have a cruise line app, keep it handy. Use the ship’s instructions to confirm when you must be aboard. Use ShoreDay to answer the next question. With the time you have left, can you fit lunch and a walk to the beach into the same outing?",
        ],
      },
      {
        title: "What should my first message say?",
        paragraphs: [
          "Replace the date, time and group in this sample with your own details. “We’re on Disney Wish in Nassau on May 5. Our crew says all aboard at 4 PM. Two adults and two kids, ages six and ten. We have $100 total for food and activities. We’d like to walk for no more than 15 minutes at a stretch. Can we see the pirates museum and eat near the port?”",
          "If you don’t have the deadline yet, say so. You can still narrow the choices. Ask which stop you could drop if you get off late. Once the crew confirms the time, send it in the same conversation and ask for the return calculation before you head out.",
          "One detail can change the whole answer. “We have $100” could mean each person has $100, or four people are sharing it. “We can walk for 15 minutes” could mean one stretch or the whole morning. Give the limit that would actually make you turn around.",
        ],
      },
      {
        title: "Can I talk instead of typing?",
        paragraphs: [
          "Yes. Send a voice note, and ShoreDay replies in voice when you speak first or ask.",
          "You can also send photos, short videos and PDFs. Ask about a menu, a recognizable landmark or your excursion confirmation.",
          "Write in Spanish if you prefer. The assistant can answer in Spanish.",
          "For a photo question, include the part of the sign that explains the offer. If the top says “$25” and the bottom says “per person,” a close-up of the number leaves out the two most expensive words on the board. Ask for the total for your group and confirm it with the seller.",
          "If you’re sharing a booking, crop it to the activity name, date, meeting instructions and times. Leave out barcodes, payment details and anything else the person planning your route doesn’t need. A photo of a landmark can help identify it. Tell the chat where you are if you also want directions.",
        ],
      },
      {
        title: "What works without internet?",
        paragraphs: [
          "Your saved plan, downloaded PDF and downloaded voice notes remain available offline. New questions and replies need internet.",
          "Open the PDF and play voice notes once while connected. Check your phone plan’s Bahamas coverage before you sail.",
          "Try a one-minute rehearsal before you leave the ship. With the files downloaded, briefly disconnect from the internet. Can you open the PDF, find the return instructions and read the latest plan? If any file still needs a connection, reconnect and save it now. A link to a map can be visible even when the map itself won’t load.",
          "Give a second adult a copy of the important parts. A screenshot with the meeting point, ship name and return times is more useful to someone with a low battery than a long thread they have to search. Check that the screenshot shows your latest plan.",
        ],
      },
      {
        title: "How do I change just one part of the plan?",
        paragraphs: [
          "Suppose you’ve finished at Queen’s Staircase and the children would rather eat than walk to the beach. Send a short update with your current location, the time on the ship’s clock and what you want to keep. “We’re at the lower end of the steps. It’s 12:10. Keep our return target, swap the beach for lunch and give us a place to turn back.”",
          "Compare the new answer with the original. Did the meeting place change? Is the new leave-by time earlier? Replace the old screenshot and reset your own alarms if needed. Anyone who already headed out with the first version needs the new meeting details too.",
        ],
      },
      {
        title: "Is there a separate ShoreDay app?",
        paragraphs: [
          PURCHASER_APP_ACCESS_COPY,
          "Your chat plan does not automatically transfer into the app. You can use the concierge without installing the separate app.",
          "If all you want is a plan you can open without a signal, start by testing the saved documents on the phone you’ll carry. Installing another app won’t give you a live reply without a connection. If your group has internet on only one phone, use that number for the conversation and give everyone else the offline details.",
        ],
      },
      {
        title: "What happens after my port day?",
        paragraphs: [
          "Included help runs through the end of your Nassau port day.",
          MEDIA_PRIVACY_COPY,
          "Coming back to Nassau? Open the same chat. Each new port call is a separate $9.99 for your group.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need a new account?",
        a: "No separate ShoreDay account or password is needed for the concierge. You need WhatsApp, which is free to download.",
      },
      {
        q: "Is the Nassau concierge a person?",
        a: "Both an automated assistant and a person. Type HUMAN to reach the founder, available daily 12–5 PM ET.",
      },
      {
        q: "Does the $9.99 cover everyone?",
        a: "It covers one group using one WhatsApp number for one Nassau port call. Food, rides and tours cost extra.",
      },
      {
        q: "Does WhatsApp send automatic head-back reminders?",
        a: "No. Ask for two alarm times to set yourself. The concierge does not set alarms or send automatic reminders.",
      },
    ],
    related: [
      "nassau-all-aboard-time",
      "nassau-cruise-with-kids",
      "nassau-cash-or-card",
    ],
    app: true,
  },
  {
    slug: "nassau-cruise-port-walking-distance",
    articleImage: "/images/shoreday/nassau/nassau-street.webp",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "Nassau Cruise Port Walks to the Beach or Queen’s Staircase",
    description:
      "Queen’s Staircase and Junkanoo Beach are each about a 13-minute walk from the port exit. Compare time at each stop and plan your walk back.",
    h1: "Things to do near Nassau cruise port, within walking distance.",
    keyword: "things to do near nassau cruise port walking distance",
    eyebrow: "A day on foot, at your pace",
    intro:
      "Queen’s Staircase suits a short history stop. Junkanoo Beach suits a longer break by the water. The walks from the port take about the same time, so choose by how you want to spend your hours ashore.",
    sections: [
      {
        title: "Can you walk around Nassau from the cruise port?",
        paragraphs: [
          "Yes. From the port’s street exit you can head downtown for a heritage stop or walk to Junkanoo Beach. Pick one main stop for a short visit and check your return route before you leave.",
          "If you have time for only a look around, start with Parliament Square. Nassau Cruise Port puts the pink government buildings about two minutes away on foot. For a longer walk with an indoor stop, the port estimates about eight minutes to Pirates of Nassau. Those numbers describe separate walks from the port. You can’t use them to estimate the distance between the two sights.",
        ],
      },
      {
        title: "Queen’s Staircase or Junkanoo Beach: which walk fits your day?",
        paragraphs: [
          "The staircase and the beach take about the same time to reach. What changes is how long you’ll want to stay. You can pause at the foot of the staircase, look up through the limestone walls and decide how much farther to go. At the beach, finding a spot, getting settled and packing up can take most of a short visit.",
        ],
        walkingComparison: true,
      },
      {
        title: "What fits in 90 minutes?",
        paragraphs: [
          "Imagine you’re already through the street exit at 10 AM and want to be back at that same exit by 11:30. You’ve allowed extra time after that to get through the port and back to your ship. Here’s how the two walks compare on paper.",
          "For Queen’s Staircase, two 13-minute walks and a 30-minute visit use 56 minutes. That leaves 34 minutes for crossings, wrong turns, photographs or a slower walk back. If you spend 40 minutes at the steps instead, you still have 24 minutes left in that window.",
          "For Junkanoo Beach, the same walks and just one hour on the sand take 86 minutes. Four minutes is very little room for a delay. If you want to swim, change and stop for a drink, give the beach a longer window. For a quick look at the water, decide on a turnaround time before you sit down.",
          "Use your outward walk to check the estimate. If getting there took 22 minutes, allow at least that much for the same route back and add room for delays. Two 22-minute walks and an hour at the beach would take 104 minutes. That’s the moment to shorten the stay.",
        ],
      },
      {
        title: "Walking off the ship with a plan",
        paragraphs: [
          "A plan helps you choose among offers with confidence. “No thanks, we’re all set” is easier when you know your next stop.",
          "See an interesting offer? Send the price board and ask whether it fits your day and budget.",
          "Bahamian food and local businesses can be part of your day. Agree any taxi fare before the ride.",
          "On the way out, look back at the entrance you’ll use on the way in. Save its location and take a picture of a nearby sign with a street name. A waterfront view can look familiar from several blocks away. A street name gives you something specific to ask about if you lose your bearings.",
        ],
      },
      {
        title: "What about free things to do near the port?",
        paragraphs: [
          "Tell ShoreDay you want a walk with no paid attraction stops. Confirm admission charges before committing to any venue.",
          "Food, rides and tours are separate from the concierge price. Ask about costs in the chat rather than assuming a stop is free.",
          "One free outing is to look at the buildings around Parliament Square and retrace your steps. To make it a history walk, look for the octagonal Nassau Public Library building near the south end of the square. The port’s guide explains why the building has such an unusual shape. It began as a jail.",
          "You can also see the limestone passage at Queen’s Staircase without adding a visit inside Fort Fincastle. Enslaved people cut the staircase from solid rock in the 1790s. If someone in your party wants to avoid climbing, check the lower approach before setting off and arrange to meet on the same side.",
        ],
      },
      {
        title: "How do I know when to turn back?",
        paragraphs: [
          "Use your leave-by time, worked backward from your back-at-pier target. Your ship’s official all-aboard time is final.",
          "Ask for your exact time left when connected. Save the plan and offline kit before leaving ship Wi-Fi.",
          "If you decide to visit both the staircase and the beach, look up the middle leg separately. The two 13-minute estimates share a starting point. Neither measures the walk from the steps to the sand. Check the full route, including the final walk to the port, before anyone commits to a second stop.",
          "A useful test at the first stop is to ask how long you’d actually get at the second one. Subtract the next walk, the walk home and your extra time for delays. If that leaves ten minutes on the beach, you might enjoy those ten minutes more where you already are.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I plan a day without a taxi?",
        a: "Ask for the walkable downtown day shape and share your walking preferences. Check the return route before adding another stop.",
      },
      {
        q: "Are walking times the same for every group?",
        a: "Build around your own group’s pace. Tell ShoreDay about children, a stroller, planned breaks and how much walking you want.",
      },
      {
        q: "Do I need a tour to use ShoreDay?",
        a: "No. Tours are optional and paid separately. ShoreDay is independent planning guidance.",
      },
    ],
    related: [
      "nassau-all-aboard-time",
      "nassau-cruise-with-kids",
      "nassau-cash-or-card",
    ],
  },
  {
    slug: "nassau-all-aboard-time",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "What Time Do I Need to Be Back on the Ship in Nassau?",
    description:
      "Understand Nassau all-aboard, back-at-pier and leave-by times. Work backward from your ship’s own deadline. $9.99 once for your whole group.",
    h1: "What time do I need to be back on the ship in Nassau?",
    keyword: "what time do I need to be back on the ship in nassau",
    eyebrow: "The time that shapes your whole day",
    intro:
      "Be back on the ship by your ship’s official all-aboard time. In Nassau, plan an earlier back-at-pier target, then work backward to when you must leave your last stop.",
    sections: [
      {
        title: "Is all-aboard the same as departure?",
        paragraphs: [
          "No. All-aboard is the passenger deadline; departure is when the ship is scheduled to leave. Use the all-aboard time your ship gives you.",
          "Never substitute another ship’s time or a generic itinerary. Onboard instructions take priority over your ShoreDay plan.",
          "If your itinerary says the ship leaves at 6 PM and you can’t find a passenger return time, you’re missing a number. Ask the crew, “What time do passengers need to be back on board today in Nassau, and which clock should I follow?” Write the answer beside the date and ship name.",
          "Before you walk down the gangway, compare the time on your phone with the time the ship is using. Ask a crew member if they differ. Check again if the phone switches networks ashore. An alarm set for the right hour on the wrong clock can undo an otherwise careful plan.",
        ],
      },
      {
        title: "How does the backward timing work?",
        paragraphs: [
          "Subtract a return buffer from all-aboard to set your back-at-pier target. Then subtract your trip back to find leave-by.",
          "In the example below, a 7:00 PM all-aboard becomes a 6:00 PM pier target and a 5:30 PM leave-by.",
          "The 60-minute buffer and 30-minute ride are illustrative allowances. Use the route, conditions and instructions for your own day.",
          "Agree on what you mean by “back at the pier.” Picture the exact place you need to reach. If your ride ends outside the port, there may still be a walk to the entrance, a line for security and a walk along the pier. Put each of those minutes somewhere in your calculation.",
          "Try the calculation in reverse once. If you leave the restaurant at 5:30, where will you be at 6? If the answer is “at the taxi drop-off” and your target is the pier beyond security, move the pickup earlier by the time it takes to get from one to the other.",
        ],
      },
      {
        title: "When should I ask for the bill?",
        paragraphs: [
          "In the example above, assume the car is moving at 5:30 PM and takes you all the way to your chosen return point. Now picture your group still sitting at a restaurant at 5:30, looking for a server. You’ve spent part of the ride home before you’ve even paid.",
          "Say you expect to need ten minutes to settle the check, five to walk to the pickup point and fifteen to find your ride. That adds half an hour before the car moves. Start closing out lunch at 5 PM. If the driver now expects a 45-minute trip instead of 30, move that first step to 4:45.",
          "The same calculation works at a beach. Include the time to gather towels, change clothes, find the rest of the group and get from the sand to the road. Time the walk in when you arrive. That gives you a first estimate for the walk out with wet gear.",
        ],
      },
      {
        title: "Why shouldn’t I copy another ship’s schedule?",
        paragraphs: [
          "Nassau departure times vary. Your ship’s own all-aboard time decides your usable window ashore.",
          "Even two people on the same ship can need different leave-by times. A couple walking from the centre of town and a family waiting for a ride from a waterpark share a deadline. They don’t share a journey home. If you split up, give each group its own departure plan and agree where you’ll meet.",
        ],
      },
      {
        title: "Can ShoreDay tell me exactly how much time is left?",
        paragraphs: [
          "Yes. Ask “how much time do I have?” for your leave-by time, pier target and exact countdown.",
          "The countdown depends on the correct all-aboard time you provide.",
          "For a 5:30 PM leave-by, the time remaining at 11:36 AM is 5 hours and 54 minutes. This is an example.",
          "A countdown to leave-by includes everything you still have to do before leaving. If it says 50 minutes, and you need 20 minutes to pay and get to the road, you have 30 minutes for the activity itself. A 40-minute tour already runs over, even if it starts right away.",
        ],
      },
      {
        title: "What if the schedule changes?",
        paragraphs: [
          "Say the crew moves all-aboard from 7 PM to 6:30 PM. Keeping the example’s hour at the pier and half-hour ride, your new target is 5:30 at the pier, with the car moving at 5. The restaurant routine now starts at 4:30. Change every alarm and tell everyone who has the old plan.",
          "A late start ashore works differently. If the gangway opens 45 minutes later than you expected and the ship keeps the same deadline, the end of your day stays put. Take 45 minutes out of your outing. Don’t slide the whole schedule forward.",
          "If you have conflicting instructions, contact the ship or its designated port contact using the details supplied for your sailing. Keep those details with your saved plan. If you think you may be late, head back promptly and follow the cruise line’s guidance. A chat reply can’t arrange for the ship to wait.",
        ],
      },
      {
        title: "Will I get an automatic reminder?",
        paragraphs: [
          "No. The WhatsApp concierge does not send automatic reminders or set alarms. Ask for two alarm times to set yourself.",
          "Save your plan before going offline. If your ship’s times change, follow onboard instructions and send the new time when connected.",
          "Give each alarm a job. In the restaurant example, label the first “Ask for the check and call the driver” and the second “Car should be moving.” If the first alert sounds and the driver can’t make the pickup, you still have time to look for another ride. Choose earlier alerts if finding transport is uncertain.",
        ],
      },
    ],
    faq: [
      {
        q: "Is back-at-pier the same as all-aboard?",
        a: "No. Your pier target is earlier, allowing a buffer before the deadline to be back on the ship.",
      },
      {
        q: "Can I use the departure time from a port schedule?",
        a: "Use your ship’s official all-aboard time instead. Published departure times do not replace onboard instructions.",
      },
      {
        q: "What if we add a beach or stop for food?",
        a: "Ask whether the extra stop fits before leave-by. Include the trip back and your return buffer.",
      },
      {
        q: "Do I need internet to see my return time?",
        a: "Your saved plan and downloaded PDF remain readable offline. A new countdown question needs an internet connection.",
      },
    ],
    related: [
      "nassau-cruise-port-walking-distance",
      "nassau-cruise-with-kids",
      "nassau-cruise-app",
    ],
    timing: true,
  },
  {
    slug: "nassau-cruise-with-kids",
    articleImage: "/images/shoreday/nassau/nassau-beach.webp",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "Nassau Cruise Port With Kids | ShoreDay",
    description:
      "Build a Nassau cruise port day around your kids’ ages, walking preferences and ship’s return time. $9.99 once for your whole group.",
    h1: "Nassau cruise port with kids: plan for your family’s pace.",
    keyword: "nassau cruise port with kids",
    eyebrow: "Less rushing. More room for your family.",
    intro:
      "Planning Nassau cruise port with kids starts with their ages, your walking preferences and the ship’s all-aboard time. Choose one realistic day shape and leave room for breaks.",
    sections: [
      {
        title: "What kind of day should we choose?",
        paragraphs: [
          "Start with beach and water, a downtown walk, local food or heritage. Tell ShoreDay what your children enjoy and what you’d rather skip.",
          "A shorter plan can be the right plan. Ask to leave space for a meal, a change of pace and the return trip.",
          "Start with the child who will run out of patience first. If your youngest happily walks for ten minutes but struggles through a long lunch, a short museum visit and a snack may give everyone more time together than a restaurant reservation across town.",
          "Ask each child to choose between two things you can actually do. “Would you rather explore a pirate ship exhibit or put your feet in the water?” is easier to answer than “What do you want to do in Nassau?” Tell them which part of the day is optional before they fall in love with it.",
        ],
      },
      {
        title: "A museum morning with a snack break",
        paragraphs: [
          "Pirates of Nassau is a self-guided museum. The Bahamas tourism office describes scenes with sound and light effects. If one child loves pirate stories and another dislikes loud surprises, ask staff what the first room is like and whether you can skip a scene or leave early. Find out before buying tickets for everyone.",
          "Imagine you have two hours from the moment you reach the port’s street exit until you want to be back there. You’ve already left time after that for the walk through the port. Try allowing 20 minutes to reach the museum, 45 inside, 20 for a snack and 20 to walk back. That leaves 15 minutes to spare.",
          "If you spend those 15 minutes waiting to enter, decide where your next break will come from. You could shorten the visit or save the snack stop for later. If the museum is closed, look at the pink buildings around Parliament Square and let the children choose a detail to photograph on the way back.",
        ],
        source: {
          label: "See the tourism office’s museum description",
          url: "https://www.bahamas.com/plan-your-trip/things-to-do/pirates-of-nassau-museum",
        },
      },
      {
        title: "What should I tell ShoreDay about my family?",
        paragraphs: [
          "Share children’s ages, your budget, stroller needs and how much walking you want. An adult uses the concierge for the group.",
          "Add your ship, Nassau date and all-aboard time. Mention anything that might make a long outing difficult.",
          "A useful request sounds like this. “Our four-year-old needs a rest by noon. Our ten-year-old wants to explore. We can manage about 15 minutes on foot between breaks. Can we do one activity together and get back to the ship for lunch?” Add whether your budget includes transport and whether both adults need to stay with the children.",
        ],
      },
      {
        title: "Can we plan around a stroller and short walks?",
        paragraphs: [
          "Yes. Describe your stroller and walking preferences when you ask for a plan. Confirm access with any venue before committing.",
          "Ask for breaks and a simpler route. A recommended day shape is not a promise about step-free access or suitability.",
          "Ask about the whole trip from the pavement to the place you want to reach. Is there a step at the door? Can you keep the stroller with you inside? Where would you leave it if you had to fold it? A lift inside a building won’t help if the only entrance you know about has stairs.",
          "At Queen’s Staircase, looking up from the lower approach and climbing all the way to the top are two different outings. Decide whether seeing the passage is enough. If you need a continuous step-free route, confirm it before you go or choose a stop where you know the access arrangements.",
        ],
      },
      {
        title: "How much beach time will we really get?",
        paragraphs: [
          "Try timing a beach visit from the moment your family leaves the port exit. On a sample two-hour outing, two 20-minute walks leave 80 minutes. Allow 15 to get settled and 20 to dry off, change and repack. That leaves 45 minutes for the beach before any extra stops or delays.",
          "If those 45 minutes are the part everyone’s excited about, pack for a short outing. Keep the change of clothes at the top of the bag. Check what facilities are available at your chosen entrance and what they cost before promising a changing room, chair or umbrella.",
        ],
      },
      {
        title: "What if the kids want to change the plan?",
        paragraphs: [
          "Ask in the same chat whether a change fits your remaining time. Keep your leave-by time as the limit.",
          "Hands full? Send a voice note. ShoreDay replies in voice when you speak first or ask for it.",
          "Try giving the older child a job that still works on a shorter route. They could choose a snack within the family budget, take three pictures for a travel diary or find a building on the map. That way the child who wants to keep exploring still gets a choice when a younger sibling needs to go back.",
        ],
      },
      {
        title: "What if we have no data ashore?",
        paragraphs: [
          "Save your plan and download the PDF before stepping off. Play voice notes once on Wi-Fi to replay downloaded notes offline.",
          "New questions need internet. Keep your back-to-ship backup card available on your phone.",
          "Agree on a precise meeting point with the other adults before leaving the ship. “By the entrance” can mean the museum door, the port gate or the gangway. Save a picture or write down the sign everyone should look for, and give each adult a copy of the return plan.",
        ],
      },
    ],
    faq: [
      {
        q: "Is the $9.99 price per child or per person?",
        a: "Neither. It covers one group, one WhatsApp number and one Nassau port call. Food, rides and tours are extra.",
      },
      {
        q: "Can my child message ShoreDay directly?",
        a: "A parent or adult should use the service to plan for the family. The site’s Privacy Policy says the service is not marketed to under-18s.",
      },
      {
        q: "Can we ask for a shorter Nassau day?",
        a: "Yes. Share your preferred pace, children’s ages and all-aboard time. Ask for one main activity with room for breaks.",
      },
      {
        q: "Does a plan confirm an activity’s age rules?",
        a: "No. Confirm age rules, access and any relevant requirements with the venue or operator before booking.",
      },
    ],
    related: [
      "nassau-all-aboard-time",
      "nassau-cruise-port-walking-distance",
      "nassau-cruise-app",
    ],
  },
  {
    slug: "is-nassau-worth-getting-off-the-ship",
    articleImage: "/images/shoreday/nassau/nassau-street.webp",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "Is It Worth Getting Off the Ship in Nassau? | ShoreDay",
    description:
      "First Nassau visit or repeat cruise? Choose a short day for your interests, group and ship’s clock. $9.99 once for your whole group.",
    h1: "Is it worth getting off the ship in Nassau?",
    keyword: "is it worth getting off the ship in nassau",
    eyebrow: "Make the port day yours",
    intro:
      "It can be worth getting off the ship in Nassau when one thing appeals to you and fits your time. Staying aboard is also a valid choice. Start with what your group wants.",
    sections: [
      {
        title: "What makes a first Nassau visit worthwhile?",
        paragraphs: [
          "Choose a day you actually want: beach time, a walkable downtown loop, local food or heritage. You don’t need a packed checklist.",
          "Work backward from all-aboard before adding stops. Decide what feels worth your time and budget.",
          "If you’re curious enough to ask, try one small outing before committing the whole day. Imagine someone at dinner asks what you did in Nassau. Would you like to say you stood at the foot of a staircase cut through solid limestone? Tried conch salad for the first time? Had the pool to yourself for ten minutes? Your answer is a good place to start.",
        ],
      },
      {
        title: "How much of Nassau can you see in an hour?",
        paragraphs: [
          "Count the hour from the street exit of the port until you want to be back at that exit. Leave separate time to walk through the port and get aboard. If you have an hour from the moment you step off the ship, you’ll have less time in town.",
          "For a short look at downtown, walk to Parliament Square. Find the pink government buildings, then look for the eight sides of the old jail that became the public library. Spend ten minutes looking up at the buildings and another ten looking down the side streets. Head back the way you came while the route is still familiar.",
          "Prefer one memorable sight? Nassau Cruise Port estimates a 13-minute walk each way to Queen’s Staircase. In a 60-minute window, that leaves 34 minutes for the visit and any delays. Allow 20 minutes to explore and you have 14 in reserve. If the walk out takes half an hour, turn back.",
        ],
        source: {
          label: "Check the port’s walking estimates and landmark descriptions",
          url: "https://nassaucruiseport.com/destination/top-attractions/",
        },
      },
      {
        title: "What would I do with a whole afternoon?",
        paragraphs: [
          "For a meal you can linger over, consider the Fish Fry at Arawak Cay. The port puts it about half an hour away on foot. With three hours from the gate and an hour each for walking and eating, you have an hour left to choose a restaurant, wait for food and get the bill. Ask about the kitchen wait before sitting down.",
          "With just 90 minutes, that same walk leaves half an hour for everything else. Pick a place closer to the waterfront or eat back aboard. A taxi might save walking, but you’ll still need to find one in both directions and agree on the fare. Decide how much of your lunch budget you’d spend on that trade.",
        ],
      },
      {
        title: "You’ve been to Nassau. You haven’t done Nassau with ShoreDay.",
        paragraphs: [
          "A repeat visit can fit a different ship’s clock and a different mood. Choose local food or a beach or heritage stop you skipped.",
          "Ask about a menu photo. Use voice notes while walking. Rework the day in the chat when you’re connected.",
          "There is no promise of secret places or special access. The value is fitting this visit to your group.",
          "Think about where you turned around last time. If you walked past the same shops twice and went straight back, try a visit built around one story. Look up Vendue House and the Pompey Museum of Slavery and Emancipation. Check opening hours and admission for your day before making the museum the reason you go ashore.",
          "If you spent your last visit racing back from a distant stop, try the opposite pace. Choose somewhere you can walk to, give yourself an hour there and come back for lunch. A repeat visit gives you the luxury of skipping every sight you’ve already seen.",
        ],
      },
      {
        title: "When might staying aboard suit you better?",
        paragraphs: [
          "Stay aboard if that is the day you want. You don’t need to buy a plan to justify a port stop.",
          "If you’re undecided, consider a shorter outing with one focus. Compare it with how you’d prefer to spend those hours aboard.",
          "Suppose a beach is your only reason to get off. Work out how long you want to spend in the water. If the answer is an hour, include the walks, a place to change and time to dry off. A 90-minute gap may give you a lovely view of the sea and very little swimming.",
          "Then compare the actual costs for your party. Say four people each want a $15 lunch ashore. That’s $60 before drinks, transport or any extra charges. If you already have lunch included aboard, ask whether trying that particular dish is worth $60 to the four of you. A morning walk followed by lunch on the ship is a third choice.",
        ],
      },
      {
        title: "Why pay for a plan when generic itineraries are free?",
        paragraphs: [
          "ShoreDay adds your ship’s clock, group’s preferences and a place to ask follow-up questions. The plan stays with your PDF and chat history.",
          "Ask about a price board, send a voice note or check your exact time left. The offline kit is there when you disconnect.",
          "The $9.99 covers your group’s planning help. It does not buy transport, meals, admission or a tour.",
          "If everyone agrees on a single stop and you’ve checked the route and timing, you may already have the answer you need. Planning help earns its keep when two people want the beach, two want lunch and one has a hard limit on walking. Put those details in the first message and ask which part of the outing you’d lose if you started an hour late.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I have to book an excursion in Nassau?",
        a: "No. ShoreDay offers independent planning guidance. Tours are optional, paid separately and may generate an affiliate commission.",
      },
      {
        q: "Is ShoreDay useful if I’ve visited Nassau before?",
        a: "Yes, if you want a day fitted to this visit’s clock, group and interests. Each Nassau port call is a separate $9.99 purchase.",
      },
      {
        q: "Can I ask questions before paying?",
        a: "Yes. It is free to message first and learn how the service works.",
      },
    ],
    related: [
      "nassau-cruise-port-walking-distance",
      "nassau-cash-or-card",
      "nassau-all-aboard-time",
    ],
  },
  {
    slug: "nassau-cash-or-card",
    articleImage: "/images/shoreday/nassau/bahamas-food.webp",
    datePublished: "2026-10-21T00:23:39-04:00",
    dateModified: "2026-12-28T20:32:22Z",
    title: "How Much Cash Do I Need in Nassau? | ShoreDay",
    description:
      "Plan Nassau spending around food, rides and tours. Ask about payment, extra charges and menu photos. $9.99 once for your whole group.",
    h1: "How much cash do I need in Nassau?",
    keyword: "how much cash do I need in nassau",
    eyebrow: "Know your day. Plan your spending.",
    intro:
      "How much cash you need in Nassau depends on your food, rides and activities. Build the day first, then confirm which places accept cards and which costs need cash.",
    sections: [
      {
        title: "Should I use cash or a card?",
        paragraphs: [
          "Confirm payment methods with the places in your plan. Don’t assume every food stand, taxi or activity accepts your preferred card.",
          "Ask about small bills when planning cash purchases. Decide your amount from your own day rather than a blanket per-person estimate.",
          "Ask the question while you can still change your mind. “Can I pay with this card for this amount today?” gives a seller a chance to mention a minimum purchase or a reader that’s out of service. Ask which currency the price is in and what the final amount will be before you tap.",
          "If you’re paying with cash, show the size of the bill you plan to use and ask what change you’ll get. A vendor who can take cash for a $6 purchase may have trouble breaking a $100 bill. A few smaller notes let you buy the one thing you came for.",
        ],
      },
      {
        title: "What should I include in my budget?",
        paragraphs: [
          "Include food, rides and any optional tours or admission. These are separate from ShoreDay’s $9.99 group planning price.",
          "Ask whether a quoted amount includes extra charges. Read the price board before ordering or agreeing to a ride.",
          "Start with the trip home. Write down what you expect the return ride to cost for everyone and how you’ll pay for it. Keep that amount apart from the money you can spend at lunch or on the beach. If the driver quotes a round trip, confirm when you pay each part and where the return pickup happens.",
        ],
      },
      {
        title: "Can ShoreDay help read a menu photo?",
        paragraphs: [
          "Yes. Send a clear photo and ask what it says. ShoreDay can read printed prices and point out extra charges.",
          "In Cam’s October 2026 Goldie’s example below, the assistant noticed the VAT and gratuity banner. This is a dated example, not a current menu quote.",
          "Always confirm the current bill and prices with the business.",
          "For a useful photo, include the corners of the page and the small print below the last dish. If you’re splitting the bill, tell the chat how many of each item you ordered. A picture of the menu won’t show the second round of drinks or which sides cost extra.",
        ],
      },
      {
        title: "How can I check the arithmetic on a lunch bill?",
        paragraphs: [
          "Take the two dishes in the photographed example. A $15 conch salad and $16 cracked conch add up to $31. If the restaurant calculates both a 10% VAT charge and a 15% gratuity on that same $31, they add $3.10 and $4.65. The example total is $38.75 before any drinks or sides.",
          "Look at the itemized bill to see which amounts are already included. Ask the server to explain the basis for each charge if your numbers differ. If you see a gratuity on the bill and a blank tip line on the payment screen, ask what you’ve already paid before adding anything. Keep the receipt until everyone has settled up.",
        ],
      },
      {
        title: "How much cash would a family of four carry?",
        paragraphs: [
          "Here’s a sample shopping list with sample prices. Suppose you’ve confirmed two cash rides at $25 each for the whole family. You want $20 for a snack stand and $10 for small purchases. You plan to put lunch on a card. Your list adds up to $80 in cash before any extra allowance.",
          "Set aside the $25 for the ride back. Pay $25 for the outward trip. Of the $55 still in your pocket, only $30 is available for snacks and shopping. If someone offers you two chairs for $20, you can see exactly what that leaves for four hungry people.",
          "Now change one word in the quote. At $25 per person, each ride for four costs $100. The same shopping list comes to $230 in cash. Ask for a total in both directions before you decide between the ride and a walkable outing. Replace every sample amount with a quote for your own day.",
        ],
      },
      {
        title: "Walk off the ship with a plan for offers",
        paragraphs: [
          "A budget and a leave-by time help you decide which offers fit. You can politely decline when you already have a plan.",
          "Snap a price board and ask about it in the chat. For a taxi, agree the fare before getting in.",
          "Local food and vendors can be part of a good day. Keep your choices tied to your group’s preferences and return time.",
          "For a beach rental, point to what you’re buying. “Does that cover both chairs and the umbrella until we leave?” Ask where to return equipment, whether there’s a deposit and when you’ll get it back. Money tied up in a deposit can’t pay for lunch while you’re using the chairs.",
          "If two families are sharing a ride, agree on the split before you climb in. Ask whether the driver can take separate payments. If one adult pays for everyone, make a quick note of the total, the currency and who has already contributed.",
        ],
      },
      {
        title: "Can I ask for a nearby ATM?",
        paragraphs: [
          "Yes. Ask ShoreDay for an ATM and a Google Maps link. Check directions, hours and reviews, then confirm when you arrive.",
          "New location questions need internet. Save the plan and downloaded PDF before disconnecting.",
          "If the card reader stops working just as you’re about to order, work backward from the cash you can spend. Can you still buy lunch and cover the ride back? If the answer is no, change the order or find another place while you have time.",
          "If a payment appears to fail after you tap, ask the seller to check the transaction and print the result before you try again. Save the receipt and the business name. An extra trip across town to find an ATM also costs minutes, so check your leave-by time before setting off.",
        ],
      },
    ],
    faq: [
      {
        q: "Does the $9.99 include food or taxis?",
        a: "No. It covers planning help and the offline kit for your group’s Nassau port call. Food, rides and tours cost extra.",
      },
      {
        q: "Are VAT and gratuity always included in menu prices?",
        a: "Check the menu and confirm with the business. The supplied Goldie’s example shows additional charges; it is not a rule for every venue.",
      },
      {
        q: "Can I send a photo of a price board before buying?",
        a: "Yes. Send a clear photo while connected and ask about the printed prices or whether the offer fits your day.",
      },
      {
        q: "Can ShoreDay quote my bank’s fees?",
        a: "Confirm card and ATM fees with your bank and the provider. Don’t treat a planning reply as your bank’s current fee schedule.",
      },
    ],
    related: [
      "nassau-cruise-port-walking-distance",
      "nassau-all-aboard-time",
      "nassau-cruise-app",
    ],
    menu: true,
  },
  {
    slug: "shoreday-vs-shore-excursions",
    datePublished: "2026-12-28T21:23:45-05:00",
    dateModified: "2026-12-28T21:23:45-05:00",
    title: "ShoreDay vs. a Ship Excursion in Nassau | ShoreDay",
    description: "Compare a $9.99 ShoreDay plan with a Nassau ship excursion. See a family budget, what each option includes and who handles the trip back.",
    "h1": "ShoreDay or a ship excursion in Nassau?",
    keyword: "ShoreDay vs shore excursions",
    eyebrow: "Two ways to spend your port day",
    intro: "Want to swim until the kids get hungry, then walk back for lunch? Plan your own day. Want a boat trip with a set meeting point and a crew expecting you? Start with the excursion listing for your sailing.",
    sections: [
      {
        title: "What does your money buy?",
        paragraphs: [
          "ShoreDay costs $9.99 once for your group for one Nassau port call. You get a personal plan in WhatsApp, a 17-page offline Playbook and chat help through your port day. Share your ship’s all-aboard time, budget and walking limits. You decide where to go, pay for each stop and arrange your own return.",
          "A ship excursion buys a place on a particular outing through your cruise line. Read the description for the meeting point, start time, duration and what’s included. If the highlight is a boat ride, check how long you’ll spend on the water. A three-hour excursion can include a bus ride, a briefing and time to get everyone aboard.",
          "Start with the one thing you’d be disappointed to miss. If that’s a seat on a particular boat, check availability with the operator or cruise line. A ShoreDay plan can help you work around a reservation. It can’t hold a seat for you."
        ]
      },
      {
        title: "What would a family of four spend?",
        paragraphs: [
          "Suppose two adults and two children want a morning at the beach. They’re happy to walk to Junkanoo Beach and eat lunch back aboard. They plan to rent two chairs. Using the $10–$15 per chair estimate in ShoreDay’s example chat, that’s $20–$30 for chairs. Add the $9.99 plan and the family spends $29.99–$39.99. Check the actual rental price before you settle in.",
          "Now suppose the family decides to ride both ways and buy lunch ashore. For this exercise, give them a $50 round-trip transport budget and $60 for lunch. That brings their total to $139.99–$149.99. Those are spending allowances. Ask for a fare for all four riders and check whether your food bill includes taxes and gratuity.",
          "On the excursion side, imagine a booking screen showing $50 per adult and $30 per child. Two adults cost $100 and two children cost $60, for a total of $160. These are sample prices. Look up your own sailing, enter each child’s age and check the final total before you compare.",
          "Check the age bands, too. If one child needs an adult ticket in this example, the excursion total changes to $180. If a younger child can’t join at all, check whether the family would need to split up. That may settle the question before price does.",
          "If the $160 includes the rides, chairs and lunch, the difference in the second example is only $10.01–$20.01 for the family. If lunch costs extra, add it to the excursion side too. If the outing includes something you couldn’t do on your own, decide how much that experience matters to you."
        ]
      },
      {
        title: "Who handles a delay on the way back?",
        paragraphs: [
          "On an independent day, you’re responsible for getting back aboard. Use the passenger all-aboard time the crew gives you for Nassau. Allow time for the port entrance, security and the walk to your gangway. Decide when to leave the last stop before you head out.",
          "Here’s an example. For a 4:30 PM all-aboard, you might aim to be back at the pier at 3:30. If getting there takes 30 minutes, you need to be on your way at 3. If paying the check and getting a ride could take another 20 minutes, start at 2:40. Set your own alarms and adjust the allowances for your route.",
          "With a ship excursion, ask your cruise line what it will do if the organized tour runs late. Royal Caribbean, for example, describes arrangements to rejoin the ship if a qualifying tour is delayed and the ship has to leave. Its policy distinguishes those tours from independent visits. Check your line’s terms before counting on any assistance.",
          "Ask a separate question if you want to leave the group after the tour for lunch. Where does the organized outing end, and when do you take responsibility for the rest of the journey? Get an answer from your excursion desk before making that extra stop."
        ],
        source: {
          label: "Read Royal Caribbean’s policy on delayed shore excursions",
          url: "https://www.royalcaribbean.com/int/en/faq/questions/will-the-ship-wait-for-guests-on-a-shore-excursion"
        }
      },
      {
        title: "What if you’ve been to Nassau before?",
        paragraphs: [
          "Picture your last visit. You enjoyed the food at Arawak Cay but spent most of the afternoon waiting for the next stop on a group tour. This time you could choose lunch as the main event. Ask about the wait at the restaurant, set a time to request the bill and keep the rest of the afternoon open.",
          "Or perhaps you walked around downtown last time and wished someone had explained the buildings you passed. A guided history excursion might earn its price even if the same streets are free to walk. Look for the name of the guide or operator, the sights you’ll enter and the amount of walking involved."
        ]
      },
      {
        title: "Do you need both?",
        paragraphs: [
          "If an excursion fills the hours you have ashore and takes care of the details you care about, you may already be set. If you have a single short walk in mind and know your way back, a free walking guide and your own alarms may be enough.",
          "If your group wants to choose its own stops and you’re still working out how to fit them together, start with a free message. Try asking, “We have two kids and want a swim and a Bahamian lunch. What do you need from us to plan that around our ship?” You can ask how ShoreDay works before paying for a plan."
        ]
      }
    ],
    faq: [
      {
        q: "Does the $9.99 cover an excursion?",
        a: "No. It covers planning and chat help for your group on one WhatsApp number. You pay separately for transport, admission, meals and tours."
      },
      {
        q: "Can ShoreDay change a tour booking?",
        a: "Contact whoever sold you the excursion about changes or refunds. Send ShoreDay the updated meeting point and times if you need to adjust your independent plans."
      },
      {
        q: "Can I use the plan without data?",
        a: "Save the plan and download the PDF while connected. New questions and replies need internet access."
      }
    ],
    related: [
      "nassau-cruise-port-walking-distance",
      "nassau-all-aboard-time",
      "nassau-cash-or-card"
    ]
  },
];
export const guideBySlug = (slug: string) =>
  GUIDES.find((g) => g.slug === slug);
