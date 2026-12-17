/* Mindprint data: questions, scoring key, archetype profiles. */

// t: archetype key, r: reverse-scored
const QUESTIONS = [
  { t: "auditor",   q: "Before discussing solutions, I want to establish what is actually causing the problem." },
  { t: "inventor",  q: "I enjoy exploring unusual possibilities before settling on a solution." },
  { t: "architect", q: "I enjoy turning a promising idea into a more workable proposal." },
  { t: "operator",  q: "I prefer to turn agreed decisions into concrete next steps promptly." },
  { t: "auditor",   q: "I feel more confident when I can examine relevant evidence from several sources." },
  { t: "inventor",  q: "I often suggest approaches that differ substantially from established practice." },
  { t: "architect", q: "I naturally look for ways to improve a solution before it is adopted." },
  { t: "operator",  q: "I am motivated by visible progress toward a completed result." },
  { t: "auditor",   q: "When a team disagrees about a problem, I ask what facts might resolve the disagreement." },
  { t: "inventor",  q: "When an initial idea seems impractical, I like exploring what could make it possible." },
  { t: "architect", q: "When evaluating options, I pay attention to feasibility and unintended consequences." },
  { t: "operator",  q: "When plans encounter resistance, I look for practical ways to keep moving." },
  { t: "auditor",   q: "I often notice missing information in an otherwise convincing proposal." },
  { t: "inventor",  q: "I find it energizing to generate several alternatives to a familiar problem." },
  { t: "architect", q: "I like testing assumptions about how a proposed solution will perform." },
  { t: "operator",  q: "I like assigning responsibilities and establishing milestones for execution." },
  { t: "auditor",   q: "I prefer to clarify the scope of a challenge before brainstorming responses." },
  { t: "inventor",  q: "I question established assumptions when considering new opportunities." },
  { t: "architect", q: "I prefer to refine an idea through feedback rather than accept its first version." },
  { t: "operator",  q: "I feel comfortable making progress when not every detail is settled." },
  { t: "auditor",   q: "When deadlines are tight, I still want to verify the assumptions behind a decision." },
  { t: "inventor",  q: "Even when a solution appears workable, I wonder what other possibilities exist." },
  { t: "architect", q: "I find satisfaction in balancing competing requirements within a solution." },
  { t: "operator",  q: "I routinely check whether proposed actions have produced their intended outcomes." },
  { t: "architect", q: "I notice small adjustments that could make an otherwise good proposal more effective." },
  { t: "operator",  q: "Once a direction is agreed, I tend to identify the first action that will create momentum." },
  { t: "inventor",  q: "A familiar problem often sparks several possible approaches in my mind without deliberate effort." },
  { t: "auditor",   q: "I sometimes return to the original problem statement after others have begun proposing solutions." },
  { t: "architect", q: "I can be satisfied with a sound first version of a solution without extensively refining it.", r: true },
  { t: "operator",  q: "I can remain engaged in extended planning even when there is little visible progress.", r: true },
  { t: "inventor",  q: "I am content to stop brainstorming once the group has found one promising direction.", r: true },
  { t: "auditor",   q: "I would be comfortable beginning to explore solutions while some details of the problem remain uncertain.", r: true },
  { t: "architect", q: "When a concept is promising but incomplete, I prefer working through its details to proposing an entirely new concept." },
  { t: "operator",  q: "I prefer learning from an early trial in practice to waiting until a plan has been perfected." },
  { t: "inventor",  q: "I enjoy considering possibilities that may not be practical in the immediate future." },
  { t: "auditor",   q: "When a project is under way, I am inclined to revisit the evidence if results do not match expectations." },
];

const SCALE = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

// Tie-break order matches the original key: Auditor > Inventor > Architect > Operator
const ORDER = ["auditor", "inventor", "architect", "operator"];
// Order of the creative cycle
const CYCLE = ["auditor", "inventor", "architect", "operator"];

// Facets: question numbers (1-based); negative = use 6 - rating
const FACETS = [
  { k: "curiosity",   name: "Curiosity",              owner: "inventor",  items: [2, 6, 18, 22, 35], d: "Appetite for the new, the odd and the not-yet-possible." },
  { k: "fluency",     name: "Idea fluency",           owner: "inventor",  items: [10, 14, 27, -31], d: "How easily options keep flowing once you start." },
  { k: "framing",     name: "Problem framing",        owner: "auditor",   items: [1, 13, 17, 28], d: "Pinning down the real question before answering it." },
  { k: "evidence",    name: "Evidence rigor",         owner: "auditor",   items: [5, 9, 21, 36], d: "Wanting facts and sources before you commit." },
  { k: "craft",       name: "Craft & polish",         owner: "architect", items: [7, 15, 19, 25], d: "Drive to test, refine and improve a solution." },
  { k: "feasibility", name: "Practical sense",        owner: "architect", items: [3, 11, 23, 33], d: "Balancing constraints and consequences into something workable." },
  { k: "momentum",    name: "Momentum",               owner: "operator",  items: [4, 8, 12, 26], d: "Energy for turning decisions into visible progress." },
  { k: "structure",   name: "Structure & follow-up",  owner: "operator",  items: [16, 24, 30], d: "Owners, milestones and checking that actions worked." },
  { k: "ambiguity",   name: "Comfort with ambiguity", owner: null,        items: [20, 29, 32, 34], d: "Willingness to move while things are still uncertain." },
];

const TYPES = {
  inventor: {
    name: "Inventor", alias: "Ideator", letter: "I", color: "#F26419", stage: "Ideate",
    gap: "exploring unconventional alternatives and fresh possibilities",
    quad: "Expand · Discover",
    blurb: "Lights up at the blank page. Sees options everywhere, questions the default and pushes past the first obvious answer.",
    tagline: "You see ten doors where everyone else sees a wall.",
    summary: "Inventors come alive at the earliest, loosest moment of a challenge, when nothing is decided and anything could work. You link ideas that don't usually meet, recast tired problems in a new light, and nudge groups past the first answer that shows up. For you, the question \"what else could this be?\" is never finished.",
    needs: "Room to roam: permission to challenge how things are usually done, to chase alternatives, and to play with possibilities before anyone nails down a direction.",
    superpowers: ["Spotting connections between ideas no one thought to put together", "Reframing a stale problem until it looks brand new", "Keeping the door open when a group wants to settle too soon", "Bringing optimism and energy to an empty whiteboard"],
    blindSpots: ["A flood of options can drown out the step where you actually choose one", "Teammates may not be sure which of your ideas you really want to back", "The hunt for something original can make you overlook a perfectly fine ordinary fix"],
    perception: "People tend to find your curiosity contagious and your ideas a breath of fresh air. When time is short, the same quality can read as racing ahead before anything has been tested, or as chasing interesting side quests.",
    pressure: "Under stress you usually produce even more options. To teammates who just want a decision, that can feel like stalling.",
    work: {
      Environment: "Open briefs, early-stage projects, whiteboards everywhere, and cultures that reward experiments more than precedent.",
      "In a team": "The spark. You widen the field of possibilities and stop the group from settling for the safe default.",
      "As a leader": "Visionary and energising. You set a bold north star and invite big thinking. You do best with a deputy who owns follow-through.",
      "In meetings": "You're at your best in kickoffs and brainstorms, and you drift during status updates and line-by-line reviews.",
      "Decision style": "Intuitive and possibility-led. You ask \"what if?\" long before \"what's next?\".",
    },
    careers: ["Product strategy", "Creative direction", "Innovation & R&D labs", "Founding a startup", "UX concepting & research", "Brand & content storytelling", "Futures & foresight", "Architecture (concept phase)"],
    life: {
      Love: "You bring novelty and spontaneity: surprise plans, new restaurants, big-dream conversations at 1am. Partners love your imagination. Remember that steady follow-through is a love language too.",
      Friendship: "You're the friend who suggests the plan no one else would have thought of, and you collect people from many different worlds.",
      "Free time": "Side projects you start (and sometimes abandon), picking up random skills, falling down research rabbit holes, making things.",
      "Travel style": "No fixed itinerary. You wander side streets, follow locals' tips and say yes to detours.",
      Recharge: "Fresh input: a museum, a new city, a strange book, a long talk with a stranger.",
    },
    talk: ["Start with the big picture and the why", "Leave room to riff before narrowing down", "Don't shoot ideas down in the first five minutes", "Ask \"what would make this possible?\" instead of \"that won't work\""],
    growth: ["Agree on selection criteria before every brainstorm, not after", "Pick one idea and run a small test before generating more", "Invite a friendly skeptic to poke holes in your favourite option", "Keep an 'idea parking lot' so letting go of an idea doesn't feel like losing it"],
    question: "Could chasing a more original idea ever blind you to the fact that a simple solution is already good enough?",
    motto: "What if we flipped it the other way round?",
    superpowerWord: "Possibility",
  },
  architect: {
    name: "Architect", alias: "Developer", letter: "A", color: "#8B3FD9", stage: "Develop",
    gap: "testing and refining ideas before committing to them",
    quad: "Expand · Deliver",
    blurb: "Turns rough sparks into solid designs. Tests assumptions, anticipates what could break and refines until it holds.",
    tagline: "You turn rough sparks into things that actually work.",
    summary: "Architects shine in the middle of the journey, when a promising idea exists but isn't ready yet. You shape loose concepts into believable plans, foresee where they might crack, and fold feedback back in until the design stands on its own. You care less about the first draft than about the version that finally holds up.",
    needs: "The chance to test assumptions, rework a concept and think through the practical details before anyone calls it finished.",
    superpowers: ["Turning fuzzy concepts into proposals people can believe in", "Seeing knock-on effects and edge cases early", "Balancing competing requirements into one elegant answer", "Turning criticism into concrete improvements"],
    blindSpots: ["Polishing long after extra changes stop adding value", "Treating 'not perfect yet' as if it meant 'not ready'", "Staying in the refinement phase because shipping means giving up control"],
    perception: "Colleagues admire your craftsmanship and your thoughtful critique. Under pressure they may feel you keep reopening details instead of deciding, and start wondering when the thing will actually launch.",
    pressure: "When stakes rise you may add more safeguards, versions and tweaks while the deadline quietly slips.",
    work: {
      Environment: "Prototyping, design reviews, roadmaps with room to iterate, and teams that take quality seriously.",
      "In a team": "The bridge. You turn a wild idea into a plan people can actually build.",
      "As a leader": "Thoughtful and high-standard. You raise the bar and coach through specific, useful feedback.",
      "In meetings": "You're strongest in critiques and working sessions, where your favourite question is \"how would this actually work?\"",
      "Decision style": "Comparative and analytical. You weigh trade-offs and stress-test before committing.",
    },
    careers: ["Product & service design", "Engineering", "Strategy consulting", "Policy design", "Editorial development", "Systems & solutions architecture", "Industrial design", "Learning design"],
    life: {
      Love: "You show care by making things better: fixing, planning, thinking two steps ahead. Partners feel looked after. Just check that a helpful suggestion doesn't land as a critique.",
      Friendship: "You're the friend people bring their half-formed plans to, because you'll make them better without killing the dream.",
      "Free time": "DIY builds, cooking a recipe and then perfecting it, strategy games, tinkering with tools and setups.",
      "Travel style": "A well-researched plan with clever backups, plus a shortlist of options for every meal.",
      Recharge: "Absorbing hands-on or brain-on work where you can watch something take shape.",
    },
    talk: ["Bring a draft rather than a blank page", "Ask how to make it better, not whether it's good", "Give time to think before expecting a final answer", "Be specific about constraints up front"],
    growth: ["Write down what 'good enough to ship' means before you start", "Set a decision deadline and honour it", "Sort must-fix issues from nice-to-haves you can handle after launch", "Ship a version 1 on purpose, then iterate in public"],
    question: "Are you refining this because it needs it, or because finishing means letting go?",
    motto: "Good idea. Now let's make it work.",
    superpowerWord: "Craft",
  },
  auditor: {
    name: "Auditor", alias: "Clarifier", letter: "Au", color: "#2F5BEA", stage: "Clarify",
    gap: "clarifying the underlying problem and gathering enough evidence",
    quad: "Focus · Discover",
    blurb: "Finds the real question first. Probes for causes, checks the evidence and keeps the team solving the right problem.",
    tagline: "You find the real question before anyone wastes time on the wrong answer.",
    summary: "Auditors do their best work at the start, working out what is really going on. You dig for root causes, check where information came from, and make sure the team is fixing the actual problem rather than a symptom. Where others see a solution waiting, you see an assumption that hasn't been tested.",
    needs: "Clear definitions, information you can trust, and time to understand causes before pouring energy into a solution.",
    superpowers: ["Bringing hidden assumptions into the open", "Defining the right problem before anyone solves the wrong one", "Telling symptoms apart from root causes", "Grounding heated debates in evidence"],
    blindSpots: ["Research can drag on when a quick experiment would teach you more", "Waiting for certainty that may never come", "Circling back to the problem statement after the group has moved on"],
    perception: "Teammates value your rigor and your sharp questions. Faster-moving colleagues may experience your repeated requests for clarity as a brake on progress.",
    pressure: "Under stress you tend to dig deeper into the data, which can slow things down just as everyone else wants to go.",
    work: {
      Environment: "Research, diagnostics, analysis-heavy roles, and cultures that respect evidence over volume.",
      "In a team": "The anchor. You keep everyone honest about what is known and what is still a guess.",
      "As a leader": "Calm and principled. Your decisions are well-founded and fair, if occasionally slower than people want.",
      "In meetings": "You're the one asking \"wait, what problem are we actually solving?\", usually just in time.",
      "Decision style": "Evidence-led. You look for the facts that would settle the disagreement.",
    },
    careers: ["Data analysis & research", "Quality & risk", "Investigative journalism", "Medicine & diagnostics", "Law & compliance", "Finance & auditing", "UX research", "Science & lab work"],
    life: {
      Love: "You listen closely and remember details, and you build trust through honesty and consistency. Partners feel deeply understood. Remember that sometimes people want comfort, not analysis.",
      Friendship: "You're the friend people call when a situation makes no sense, because you'll help them see it clearly.",
      "Free time": "Documentaries, puzzles, deep-dive reading, becoming the quiet expert on a niche topic.",
      "Travel style": "You read the reviews, learn the history and understand the context before you land.",
      Recharge: "Quiet time to think, organise your thoughts and get to the bottom of something.",
    },
    talk: ["Share the context and data, not just the conclusion", "Be precise; vague claims will get questioned", "Explain your reasoning", "Give a heads-up before a big decision rather than springing it"],
    growth: ["Timebox research and say upfront what evidence would change your mind", "Use small experiments to answer open questions", "Share your 'best current understanding' even when it's provisional", "Ask 'what's the cost of waiting?' as often as 'what don't we know?'"],
    question: "When does insisting on a clear problem definition protect the team, and when does it stop the team from learning by doing?",
    motto: "Hold on. What are we actually trying to solve?",
    superpowerWord: "Clarity",
  },
  operator: {
    name: "Operator", alias: "Implementor", letter: "O", color: "#0E9F6E", stage: "Implement",
    gap: "turning a decision into timely, concrete action",
    quad: "Focus · Deliver",
    blurb: "Turns decisions into motion. Sets milestones, rallies people and learns fast from what happens in the real world.",
    tagline: "You turn decisions into motion, and motion into results.",
    summary: "Operators light up at the finish line of the process, when it's time to make things real. You translate agreements into next steps, rally people around milestones, and learn quickly from what actually happens out in the world. To you, an idea isn't finished until someone can see it working.",
    needs: "A clear destination, real ownership, the resources to deliver, and the chance to turn decisions into measurable action.",
    superpowers: ["Creating momentum from a standstill", "Coordinating people, owners and milestones", "Holding yourself and others accountable", "Learning fast from real-world feedback"],
    blindSpots: ["Committing before the problem has been properly defined", "Closing a discussion before alternatives get a fair hearing", "Running very efficiently in the wrong direction"],
    perception: "People love your decisiveness and follow-through. More exploratory teammates may feel conversations get shut down before they've had their say.",
    pressure: "Under stress you push harder and faster, and you can leave people behind without noticing.",
    work: {
      Environment: "Launches, operations, fast-moving teams with visible targets and clear scoreboards.",
      "In a team": "The engine. You make sure ideas leave the whiteboard and become real.",
      "As a leader": "Direct and results-focused, crystal clear about who does what by when.",
      "In meetings": "You love the last ten minutes: owners, dates and next steps.",
      "Decision style": "Pragmatic. Good enough, let's go, and we'll adjust as we learn.",
    },
    careers: ["Operations & program management", "Entrepreneurship & sales", "Event & production management", "Project management", "Emergency & frontline services", "Supply chain & logistics", "Growth & marketing ops", "Hospitality management"],
    life: {
      Love: "You show care through action: showing up, organising, making things happen. Partners know they can count on you. Slow down sometimes to enjoy the moment, not just the plan.",
      Friendship: "You're the one who actually books the trip, makes the group chat move and gets everyone there on time.",
      "Free time": "Sports and fitness goals, home projects with a visible finish line, anything with a checklist.",
      "Travel style": "Efficient itineraries. You see more in two days than most people see in five.",
      Recharge: "Crossing things off. Physical activity and finished projects.",
    },
    talk: ["Get to the point quickly", "Bring a recommendation, not just a problem", "End with next steps and owners", "Tell me what 'done' looks like"],
    growth: ["Before committing big resources, write a two-line problem statement", "Always consider at least one credible alternative", "Build a checkpoint into every plan where you can change course", "Ask the quietest person in the room for their view before closing"],
    question: "When is your urgency a competitive edge, and when does it help the team build the wrong solution faster?",
    motto: "Great. Who's doing what by Friday?",
    superpowerWord: "Momentum",
  },
};

// Primary + secondary blend titles
const BLENDS = {
  "inventor-architect": ["The Visionary Builder", "You dream big, then you engineer the dream. Ideas don't just appear around you; they get shaped into something real."],
  "inventor-auditor":   ["The Curious Investigator", "You question everything: first what's really wrong, then what's truly possible. A rare mix of imagination and skepticism."],
  "inventor-operator":  ["The Spark Plug", "Idea to action in record time. You imagine boldly and you're also happy to just try it and see."],
  "architect-inventor": ["The Inventive Engineer", "You love making ideas work, and you're never short of new ones to make work. Craft with a creative streak."],
  "architect-auditor":  ["The Master Planner", "Evidence-based and precise. You build solutions on foundations that have been checked and double-checked."],
  "architect-operator": ["The Builder", "You design it well and you see it through. Quality and delivery live in the same person."],
  "auditor-inventor":   ["The Insight Hunter", "You find the real problem, then reimagine it. Your 'aha' moments come from looking deeper than anyone else."],
  "auditor-architect":  ["The Analyst", "Rigorous from definition to design. You make sure the right problem gets a well-engineered answer."],
  "auditor-operator":   ["The Steady Hand", "Know the facts, then act decisively. Grounded, reliable and quietly effective."],
  "operator-inventor":  ["The Catalyst", "You make bold things happen fast. Energy and imagination, pointed straight at results."],
  "operator-architect": ["The Executor", "Plans that work, delivered on time. You turn good designs into shipped reality."],
  "operator-auditor":   ["The Pragmatist", "Facts first, then full speed. You act fast, but rarely blindly."],
};

// How the primary type collaborates with each other type
const PAIRS = {
  inventor: {
    architect: "Your natural build partner. You throw the spark, they make it fireproof. Give them space to critique without taking it personally.",
    auditor: "They'll ask what the problem really is before you're ready to answer. Their questions make your ideas sharper. Invite them in early.",
    operator: "Your opposite corner and your biggest growth partner. They'll push you to pick one idea and move. Agree on a 'decide by' date together.",
  },
  architect: {
    inventor: "They bring raw material, you bring shape. Resist fixing their idea in the first five minutes; let it breathe first.",
    auditor: "Your opposite corner. They'll question whether you're solving the right problem at all. Agree on the problem statement before you start refining.",
    operator: "They'll ask when it ships. Let them set the deadline and decide together what counts as 'good enough'.",
  },
  auditor: {
    inventor: "They'll want to jump to possibilities while you're still defining the problem. Give them a clear question and watch the ideas get better.",
    architect: "Your opposite corner. They'll want to start building before the evidence is in. Share your findings early so they build on solid ground.",
    operator: "They want to move now. Tell them exactly what you need to know before acting and how long it will take to find out.",
  },
  operator: {
    inventor: "Your opposite corner and a powerful pairing. They widen the options before you commit. Give them one protected session to explore.",
    architect: "They'll want one more iteration. Agree on 'minimum viable' together so you can launch without fights.",
    auditor: "They'll check that you're solving the right thing. A ten-minute problem-definition chat with them can save weeks of work.",
  },
};

const PATTERNS = {
  "Distinct primary": "One mind clearly leads. You have a strong, recognisable home base in the creative cycle, and you'll feel most energised when work lets you live there.",
  "Two-mind blend": "Two minds share the lead almost equally. You move fluidly between them, which makes you a natural bridge between those two moments of the process.",
  "Three-mind blend": "Three minds sit close together. You're adaptable across most of the creative cycle, and your one quieter mind is the clearest place to borrow strength from others.",
  "Broadly balanced": "All four minds are within a hair of each other. You can flex into almost any role. The risk is that you never claim one, so name which moment you want to own on each project.",
};

/* ---------- Subtypes ----------
   Two extra letters on top of the main type:
   Tempo  — B (Bold): moves while things are still uncertain  |  D (Deliberate): wants things settled first
            from the "Comfort with ambiguity" trait (items 20, 29, 32, 34), Bold if >= 50
   Range  — F (Focused): one mind clearly dominates           |  V (Versatile): minds sit close together
            from the gap between your highest and lowest mind, Focused if >= 8 points
*/
const SUBTYPE_AXES = {
  tempo: { B: { name: "Bold", d: "You're happy to move before every detail is settled. Uncertainty feels like room to play, not a reason to wait." },
           D: { name: "Deliberate", d: "You like the ground to feel solid before you step. You'd rather settle the details than discover them the hard way." } },
  range: { F: { name: "Focused", d: "One mind clearly leads. You have a sharp, recognisable style and go deep in your favourite part of the process." },
           V: { name: "Versatile", d: "Your minds sit close together. You shape-shift across the process and can cover for whoever's missing." } },
};

const SUBTYPES = {
  inventor: {
    BF: { name: "The Firestarter", d: "Pure creative ignition. You throw out bold, unfiltered ideas and love chasing them before anyone has a chance to say \"but\".", edge: "Unmatched speed from blank page to a dozen wild possibilities.", watch: "Leaving a trail of exciting half-started ideas behind you." },
    BV: { name: "The Wildcard", d: "Imaginative and unpredictable in the best way. You dream big, but you'll also roll up your sleeves and test it the same afternoon.", edge: "You can take an idea surprisingly far on your own.", watch: "Changing direction so often that the team gets whiplash." },
    DF: { name: "The Daydreamer", d: "A deep, reflective imaginer. Your ideas arrive slowly and fully formed, often in the shower or on a long walk.", edge: "Original concepts with real depth, not just novelty.", watch: "Keeping your best ideas in your head until the moment has passed." },
    DV: { name: "The Muse", d: "Thoughtful, curious and broad. You inspire others by asking beautiful questions and connecting dots across the whole project.", edge: "Ideas that already fit the bigger picture.", watch: "Being so balanced that people forget how creative you are. Speak up first sometimes." },
  },
  architect: {
    BF: { name: "The Rapid Prototyper", d: "You'd rather build version one today than debate it for a week. You refine by making, testing and remaking.", edge: "Turning ideas into something tangible astonishingly fast.", watch: "Polishing the prototype instead of checking it solves the right problem." },
    BV: { name: "The Tinkerer", d: "Endlessly hands-on and adaptable. You jump between imagining, fixing and shipping, improving everything you touch.", edge: "You can make almost anything work with what's lying around.", watch: "Spreading your improvements across too many things at once." },
    DF: { name: "The Perfectionist", d: "A true craftsperson. You stress-test every assumption and won't sign off until it's genuinely excellent.", edge: "Work that holds up under the toughest scrutiny.", watch: "Missing the window because \"almost perfect\" never feels finished." },
    DV: { name: "The Craftsperson", d: "Patient, thorough and well-rounded. You see the whole system and shape it carefully, piece by piece.", edge: "Solutions that are both well-made and well-fitted to their context.", watch: "Taking on every role so nothing ever feels quite ready to hand over." },
  },
  auditor: {
    BF: { name: "The Detective", d: "Sharp, fast and forensic. You follow the clues quickly and aren't afraid to name the real problem out loud.", edge: "Cutting through noise to the root cause in record time.", watch: "Calling it before all the evidence is actually in." },
    BV: { name: "The Scout", d: "You run ahead to check the terrain, then report back. Curious, quick and useful at every stage of the process.", edge: "Spotting risks and opportunities before anyone else sees them.", watch: "Jumping from investigation to investigation without closing any." },
    DF: { name: "The Scholar", d: "Rigorous and deep. You read the fine print, check the sources and build understanding nobody can poke holes in.", edge: "Analysis the whole team can trust completely.", watch: "Researching long after the team needed a good-enough answer." },
    DV: { name: "The Navigator", d: "Calm and clear-headed across the whole journey. You keep everyone oriented on what's true and where you're really heading.", edge: "Keeping the team on course when things get confusing.", watch: "Being so even-handed that your own strong opinion never gets heard." },
  },
  operator: {
    BF: { name: "The Trailblazer", d: "All forward motion. You launch, learn and iterate while others are still planning the kickoff.", edge: "Getting momentum when everything else is stuck.", watch: "Sprinting so fast that you leave your team, and the details, behind." },
    BV: { name: "The Fixer", d: "Resourceful and unflappable. Whatever breaks, you'll find a way to get it moving again.", edge: "Calm, practical problem-solving under real-world pressure.", watch: "Becoming everyone's emergency contact and never getting your own work done." },
    DF: { name: "The Conductor", d: "Organised and precise. You build the plan, set the milestones and make sure every instrument comes in on cue.", edge: "Reliable delivery, on time, every time.", watch: "Holding so tightly to the plan that you miss a better route." },
    DV: { name: "The Anchor", d: "Steady and dependable across the board. You bring structure and calm to whatever the team needs next.", edge: "Being the person everyone trusts to make it actually happen.", watch: "Quietly carrying more than your share without asking for help." },
  },
};
