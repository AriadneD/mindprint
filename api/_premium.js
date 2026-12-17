/* Server-only paid report content. Files starting with "_" in /api are not public routes. */
const TYPES = {
  "inventor": {
    "needs": "Room to roam: permission to challenge how things are usually done, to chase alternatives, and to play with possibilities before anyone nails down a direction.",
    "superpowers": [
      "Spotting connections between ideas no one thought to put together",
      "Reframing a stale problem until it looks brand new",
      "Keeping the door open when a group wants to settle too soon",
      "Bringing optimism and energy to an empty whiteboard"
    ],
    "blindSpots": [
      "A flood of options can drown out the step where you actually choose one",
      "Teammates may not be sure which of your ideas you really want to back",
      "The hunt for something original can make you overlook a perfectly fine ordinary fix"
    ],
    "perception": "People tend to find your curiosity contagious and your ideas a breath of fresh air. When time is short, the same quality can read as racing ahead before anything has been tested, or as chasing interesting side quests.",
    "pressure": "Under stress you usually produce even more options. To teammates who just want a decision, that can feel like stalling.",
    "work": {
      "Environment": "Open briefs, early-stage projects, whiteboards everywhere, and cultures that reward experiments more than precedent.",
      "In a team": "The spark. You widen the field of possibilities and stop the group from settling for the safe default.",
      "As a leader": "Visionary and energising. You set a bold north star and invite big thinking. You do best with a deputy who owns follow-through.",
      "In meetings": "You're at your best in kickoffs and brainstorms, and you drift during status updates and line-by-line reviews.",
      "Decision style": "Intuitive and possibility-led. You ask \"what if?\" long before \"what's next?\"."
    },
    "careers": [
      "Product strategy",
      "Creative direction",
      "Innovation & R&D labs",
      "Founding a startup",
      "UX concepting & research",
      "Brand & content storytelling",
      "Futures & foresight",
      "Architecture (concept phase)"
    ],
    "life": {
      "Love": "You bring novelty and spontaneity: surprise plans, new restaurants, big-dream conversations at 1am. Partners love your imagination. Remember that steady follow-through is a love language too.",
      "Friendship": "You're the friend who suggests the plan no one else would have thought of, and you collect people from many different worlds.",
      "Free time": "Side projects you start (and sometimes abandon), picking up random skills, falling down research rabbit holes, making things.",
      "Travel style": "No fixed itinerary. You wander side streets, follow locals' tips and say yes to detours.",
      "Recharge": "Fresh input: a museum, a new city, a strange book, a long talk with a stranger."
    },
    "talk": [
      "Start with the big picture and the why",
      "Leave room to riff before narrowing down",
      "Don't shoot ideas down in the first five minutes",
      "Ask \"what would make this possible?\" instead of \"that won't work\""
    ],
    "growth": [
      "Agree on selection criteria before every brainstorm, not after",
      "Pick one idea and run a small test before generating more",
      "Invite a friendly skeptic to poke holes in your favourite option",
      "Keep an 'idea parking lot' so letting go of an idea doesn't feel like losing it"
    ],
    "question": "Could chasing a more original idea ever blind you to the fact that a simple solution is already good enough?"
  },
  "architect": {
    "needs": "The chance to test assumptions, rework a concept and think through the practical details before anyone calls it finished.",
    "superpowers": [
      "Turning fuzzy concepts into proposals people can believe in",
      "Seeing knock-on effects and edge cases early",
      "Balancing competing requirements into one elegant answer",
      "Turning criticism into concrete improvements"
    ],
    "blindSpots": [
      "Polishing long after extra changes stop adding value",
      "Treating 'not perfect yet' as if it meant 'not ready'",
      "Staying in the refinement phase because shipping means giving up control"
    ],
    "perception": "Colleagues admire your craftsmanship and your thoughtful critique. Under pressure they may feel you keep reopening details instead of deciding, and start wondering when the thing will actually launch.",
    "pressure": "When stakes rise you may add more safeguards, versions and tweaks while the deadline quietly slips.",
    "work": {
      "Environment": "Prototyping, design reviews, roadmaps with room to iterate, and teams that take quality seriously.",
      "In a team": "The bridge. You turn a wild idea into a plan people can actually build.",
      "As a leader": "Thoughtful and high-standard. You raise the bar and coach through specific, useful feedback.",
      "In meetings": "You're strongest in critiques and working sessions, where your favourite question is \"how would this actually work?\"",
      "Decision style": "Comparative and analytical. You weigh trade-offs and stress-test before committing."
    },
    "careers": [
      "Product & service design",
      "Engineering",
      "Strategy consulting",
      "Policy design",
      "Editorial development",
      "Systems & solutions architecture",
      "Industrial design",
      "Learning design"
    ],
    "life": {
      "Love": "You show care by making things better: fixing, planning, thinking two steps ahead. Partners feel looked after. Just check that a helpful suggestion doesn't land as a critique.",
      "Friendship": "You're the friend people bring their half-formed plans to, because you'll make them better without killing the dream.",
      "Free time": "DIY builds, cooking a recipe and then perfecting it, strategy games, tinkering with tools and setups.",
      "Travel style": "A well-researched plan with clever backups, plus a shortlist of options for every meal.",
      "Recharge": "Absorbing hands-on or brain-on work where you can watch something take shape."
    },
    "talk": [
      "Bring a draft rather than a blank page",
      "Ask how to make it better, not whether it's good",
      "Give time to think before expecting a final answer",
      "Be specific about constraints up front"
    ],
    "growth": [
      "Write down what 'good enough to ship' means before you start",
      "Set a decision deadline and honour it",
      "Sort must-fix issues from nice-to-haves you can handle after launch",
      "Ship a version 1 on purpose, then iterate in public"
    ],
    "question": "Are you refining this because it needs it, or because finishing means letting go?"
  },
  "auditor": {
    "needs": "Clear definitions, information you can trust, and time to understand causes before pouring energy into a solution.",
    "superpowers": [
      "Bringing hidden assumptions into the open",
      "Defining the right problem before anyone solves the wrong one",
      "Telling symptoms apart from root causes",
      "Grounding heated debates in evidence"
    ],
    "blindSpots": [
      "Research can drag on when a quick experiment would teach you more",
      "Waiting for certainty that may never come",
      "Circling back to the problem statement after the group has moved on"
    ],
    "perception": "Teammates value your rigor and your sharp questions. Faster-moving colleagues may experience your repeated requests for clarity as a brake on progress.",
    "pressure": "Under stress you tend to dig deeper into the data, which can slow things down just as everyone else wants to go.",
    "work": {
      "Environment": "Research, diagnostics, analysis-heavy roles, and cultures that respect evidence over volume.",
      "In a team": "The anchor. You keep everyone honest about what is known and what is still a guess.",
      "As a leader": "Calm and principled. Your decisions are well-founded and fair, if occasionally slower than people want.",
      "In meetings": "You're the one asking \"wait, what problem are we actually solving?\", usually just in time.",
      "Decision style": "Evidence-led. You look for the facts that would settle the disagreement."
    },
    "careers": [
      "Data analysis & research",
      "Quality & risk",
      "Investigative journalism",
      "Medicine & diagnostics",
      "Law & compliance",
      "Finance & auditing",
      "UX research",
      "Science & lab work"
    ],
    "life": {
      "Love": "You listen closely and remember details, and you build trust through honesty and consistency. Partners feel deeply understood. Remember that sometimes people want comfort, not analysis.",
      "Friendship": "You're the friend people call when a situation makes no sense, because you'll help them see it clearly.",
      "Free time": "Documentaries, puzzles, deep-dive reading, becoming the quiet expert on a niche topic.",
      "Travel style": "You read the reviews, learn the history and understand the context before you land.",
      "Recharge": "Quiet time to think, organise your thoughts and get to the bottom of something."
    },
    "talk": [
      "Share the context and data, not just the conclusion",
      "Be precise; vague claims will get questioned",
      "Explain your reasoning",
      "Give a heads-up before a big decision rather than springing it"
    ],
    "growth": [
      "Timebox research and say upfront what evidence would change your mind",
      "Use small experiments to answer open questions",
      "Share your 'best current understanding' even when it's provisional",
      "Ask 'what's the cost of waiting?' as often as 'what don't we know?'"
    ],
    "question": "When does insisting on a clear problem definition protect the team, and when does it stop the team from learning by doing?"
  },
  "operator": {
    "needs": "A clear destination, real ownership, the resources to deliver, and the chance to turn decisions into measurable action.",
    "superpowers": [
      "Creating momentum from a standstill",
      "Coordinating people, owners and milestones",
      "Holding yourself and others accountable",
      "Learning fast from real-world feedback"
    ],
    "blindSpots": [
      "Committing before the problem has been properly defined",
      "Closing a discussion before alternatives get a fair hearing",
      "Running very efficiently in the wrong direction"
    ],
    "perception": "People love your decisiveness and follow-through. More exploratory teammates may feel conversations get shut down before they've had their say.",
    "pressure": "Under stress you push harder and faster, and you can leave people behind without noticing.",
    "work": {
      "Environment": "Launches, operations, fast-moving teams with visible targets and clear scoreboards.",
      "In a team": "The engine. You make sure ideas leave the whiteboard and become real.",
      "As a leader": "Direct and results-focused, crystal clear about who does what by when.",
      "In meetings": "You love the last ten minutes: owners, dates and next steps.",
      "Decision style": "Pragmatic. Good enough, let's go, and we'll adjust as we learn."
    },
    "careers": [
      "Operations & program management",
      "Entrepreneurship & sales",
      "Event & production management",
      "Project management",
      "Emergency & frontline services",
      "Supply chain & logistics",
      "Growth & marketing ops",
      "Hospitality management"
    ],
    "life": {
      "Love": "You show care through action: showing up, organising, making things happen. Partners know they can count on you. Slow down sometimes to enjoy the moment, not just the plan.",
      "Friendship": "You're the one who actually books the trip, makes the group chat move and gets everyone there on time.",
      "Free time": "Sports and fitness goals, home projects with a visible finish line, anything with a checklist.",
      "Travel style": "Efficient itineraries. You see more in two days than most people see in five.",
      "Recharge": "Crossing things off. Physical activity and finished projects."
    },
    "talk": [
      "Get to the point quickly",
      "Bring a recommendation, not just a problem",
      "End with next steps and owners",
      "Tell me what 'done' looks like"
    ],
    "growth": [
      "Before committing big resources, write a two-line problem statement",
      "Always consider at least one credible alternative",
      "Build a checkpoint into every plan where you can change course",
      "Ask the quietest person in the room for their view before closing"
    ],
    "question": "When is your urgency a competitive edge, and when does it help the team build the wrong solution faster?"
  }
};
const PAIRS = {
  "inventor": {
    "architect": "Your natural build partner. You throw the spark, they make it fireproof. Give them space to critique without taking it personally.",
    "auditor": "They'll ask what the problem really is before you're ready to answer. Their questions make your ideas sharper. Invite them in early.",
    "operator": "Your opposite corner and your biggest growth partner. They'll push you to pick one idea and move. Agree on a 'decide by' date together."
  },
  "architect": {
    "inventor": "They bring raw material, you bring shape. Resist fixing their idea in the first five minutes; let it breathe first.",
    "auditor": "Your opposite corner. They'll question whether you're solving the right problem at all. Agree on the problem statement before you start refining.",
    "operator": "They'll ask when it ships. Let them set the deadline and decide together what counts as 'good enough'."
  },
  "auditor": {
    "inventor": "They'll want to jump to possibilities while you're still defining the problem. Give them a clear question and watch the ideas get better.",
    "architect": "Your opposite corner. They'll want to start building before the evidence is in. Share your findings early so they build on solid ground.",
    "operator": "They want to move now. Tell them exactly what you need to know before acting and how long it will take to find out."
  },
  "operator": {
    "inventor": "Your opposite corner and a powerful pairing. They widen the options before you commit. Give them one protected session to explore.",
    "architect": "They'll want one more iteration. Agree on 'minimum viable' together so you can launch without fights.",
    "auditor": "They'll check that you're solving the right thing. A ten-minute problem-definition chat with them can save weeks of work."
  }
};
const SUBTYPES = {
  "inventor": {
    "BF": {
      "edge": "Unmatched speed from blank page to a dozen wild possibilities.",
      "watch": "Leaving a trail of exciting half-started ideas behind you."
    },
    "BV": {
      "edge": "You can take an idea surprisingly far on your own.",
      "watch": "Changing direction so often that the team gets whiplash."
    },
    "DF": {
      "edge": "Original concepts with real depth, not just novelty.",
      "watch": "Keeping your best ideas in your head until the moment has passed."
    },
    "DV": {
      "edge": "Ideas that already fit the bigger picture.",
      "watch": "Being so balanced that people forget how creative you are. Speak up first sometimes."
    }
  },
  "architect": {
    "BF": {
      "edge": "Turning ideas into something tangible astonishingly fast.",
      "watch": "Polishing the prototype instead of checking it solves the right problem."
    },
    "BV": {
      "edge": "You can make almost anything work with what's lying around.",
      "watch": "Spreading your improvements across too many things at once."
    },
    "DF": {
      "edge": "Work that holds up under the toughest scrutiny.",
      "watch": "Missing the window because \"almost perfect\" never feels finished."
    },
    "DV": {
      "edge": "Solutions that are both well-made and well-fitted to their context.",
      "watch": "Taking on every role so nothing ever feels quite ready to hand over."
    }
  },
  "auditor": {
    "BF": {
      "edge": "Cutting through noise to the root cause in record time.",
      "watch": "Calling it before all the evidence is actually in."
    },
    "BV": {
      "edge": "Spotting risks and opportunities before anyone else sees them.",
      "watch": "Jumping from investigation to investigation without closing any."
    },
    "DF": {
      "edge": "Analysis the whole team can trust completely.",
      "watch": "Researching long after the team needed a good-enough answer."
    },
    "DV": {
      "edge": "Keeping the team on course when things get confusing.",
      "watch": "Being so even-handed that your own strong opinion never gets heard."
    }
  },
  "operator": {
    "BF": {
      "edge": "Getting momentum when everything else is stuck.",
      "watch": "Sprinting so fast that you leave your team, and the details, behind."
    },
    "BV": {
      "edge": "Calm, practical problem-solving under real-world pressure.",
      "watch": "Becoming everyone's emergency contact and never getting your own work done."
    },
    "DF": {
      "edge": "Reliable delivery, on time, every time.",
      "watch": "Holding so tightly to the plan that you miss a better route."
    },
    "DV": {
      "edge": "Being the person everyone trusts to make it actually happen.",
      "watch": "Quietly carrying more than your share without asking for help."
    }
  }
};
const QTYPES = ["auditor","inventor","architect","operator","auditor","inventor","architect","operator","auditor","inventor","architect","operator","auditor","inventor","architect","operator","auditor","inventor","architect","operator","auditor","inventor","architect","operator","architect","operator","inventor","auditor","architect","operator","inventor","auditor","architect","operator","inventor","auditor"];
const REVERSED = [28,29,30,31];
const ORDER = ["auditor","inventor","architect","operator"];
const AMBIGUITY_ITEMS = [20, 29, 32, 34];
module.exports = { TYPES, PAIRS, SUBTYPES, QTYPES, REVERSED, ORDER, AMBIGUITY_ITEMS };
