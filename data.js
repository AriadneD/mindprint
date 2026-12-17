/* Mindprint public data: questions, scoring key and the free part of each profile.
   The paid report content lives server-side in api/_premium.js. */
const QUESTIONS = [
  {"t":"auditor","q":"Before discussing solutions, I want to establish what is actually causing the problem."},
  {"t":"inventor","q":"I enjoy exploring unusual possibilities before settling on a solution."},
  {"t":"architect","q":"I enjoy turning a promising idea into a more workable proposal."},
  {"t":"operator","q":"I prefer to turn agreed decisions into concrete next steps promptly."},
  {"t":"auditor","q":"I feel more confident when I can examine relevant evidence from several sources."},
  {"t":"inventor","q":"I often suggest approaches that differ substantially from established practice."},
  {"t":"architect","q":"I naturally look for ways to improve a solution before it is adopted."},
  {"t":"operator","q":"I am motivated by visible progress toward a completed result."},
  {"t":"auditor","q":"When a team disagrees about a problem, I ask what facts might resolve the disagreement."},
  {"t":"inventor","q":"When an initial idea seems impractical, I like exploring what could make it possible."},
  {"t":"architect","q":"When evaluating options, I pay attention to feasibility and unintended consequences."},
  {"t":"operator","q":"When plans encounter resistance, I look for practical ways to keep moving."},
  {"t":"auditor","q":"I often notice missing information in an otherwise convincing proposal."},
  {"t":"inventor","q":"I find it energizing to generate several alternatives to a familiar problem."},
  {"t":"architect","q":"I like testing assumptions about how a proposed solution will perform."},
  {"t":"operator","q":"I like assigning responsibilities and establishing milestones for execution."},
  {"t":"auditor","q":"I prefer to clarify the scope of a challenge before brainstorming responses."},
  {"t":"inventor","q":"I question established assumptions when considering new opportunities."},
  {"t":"architect","q":"I prefer to refine an idea through feedback rather than accept its first version."},
  {"t":"operator","q":"I feel comfortable making progress when not every detail is settled."},
  {"t":"auditor","q":"When deadlines are tight, I still want to verify the assumptions behind a decision."},
  {"t":"inventor","q":"Even when a solution appears workable, I wonder what other possibilities exist."},
  {"t":"architect","q":"I find satisfaction in balancing competing requirements within a solution."},
  {"t":"operator","q":"I routinely check whether proposed actions have produced their intended outcomes."},
  {"t":"architect","q":"I notice small adjustments that could make an otherwise good proposal more effective."},
  {"t":"operator","q":"Once a direction is agreed, I tend to identify the first action that will create momentum."},
  {"t":"inventor","q":"A familiar problem often sparks several possible approaches in my mind without deliberate effort."},
  {"t":"auditor","q":"I sometimes return to the original problem statement after others have begun proposing solutions."},
  {"t":"architect","q":"I can be satisfied with a sound first version of a solution without extensively refining it.","r":true},
  {"t":"operator","q":"I can remain engaged in extended planning even when there is little visible progress.","r":true},
  {"t":"inventor","q":"I am content to stop brainstorming once the group has found one promising direction.","r":true},
  {"t":"auditor","q":"I would be comfortable beginning to explore solutions while some details of the problem remain uncertain.","r":true},
  {"t":"architect","q":"When a concept is promising but incomplete, I prefer working through its details to proposing an entirely new concept."},
  {"t":"operator","q":"I prefer learning from an early trial in practice to waiting until a plan has been perfected."},
  {"t":"inventor","q":"I enjoy considering possibilities that may not be practical in the immediate future."},
  {"t":"auditor","q":"When a project is under way, I am inclined to revisit the evidence if results do not match expectations."}
];

const SCALE = ["Strongly disagree","Disagree","Neutral","Agree","Strongly agree"];
const ORDER = ["auditor","inventor","architect","operator"];
const CYCLE = ["auditor","inventor","architect","operator"];
const FACETS = [
  {
    "k": "curiosity",
    "name": "Curiosity",
    "owner": "inventor",
    "items": [
      2,
      6,
      18,
      22,
      35
    ],
    "d": "Appetite for the new, the odd and the not-yet-possible."
  },
  {
    "k": "fluency",
    "name": "Idea fluency",
    "owner": "inventor",
    "items": [
      10,
      14,
      27,
      -31
    ],
    "d": "How easily options keep flowing once you start."
  },
  {
    "k": "framing",
    "name": "Problem framing",
    "owner": "auditor",
    "items": [
      1,
      13,
      17,
      28
    ],
    "d": "Pinning down the real question before answering it."
  },
  {
    "k": "evidence",
    "name": "Evidence rigor",
    "owner": "auditor",
    "items": [
      5,
      9,
      21,
      36
    ],
    "d": "Wanting facts and sources before you commit."
  },
  {
    "k": "craft",
    "name": "Craft & polish",
    "owner": "architect",
    "items": [
      7,
      15,
      19,
      25
    ],
    "d": "Drive to test, refine and improve a solution."
  },
  {
    "k": "feasibility",
    "name": "Practical sense",
    "owner": "architect",
    "items": [
      3,
      11,
      23,
      33
    ],
    "d": "Balancing constraints and consequences into something workable."
  },
  {
    "k": "momentum",
    "name": "Momentum",
    "owner": "operator",
    "items": [
      4,
      8,
      12,
      26
    ],
    "d": "Energy for turning decisions into visible progress."
  },
  {
    "k": "structure",
    "name": "Structure & follow-up",
    "owner": "operator",
    "items": [
      16,
      24,
      30
    ],
    "d": "Owners, milestones and checking that actions worked."
  },
  {
    "k": "ambiguity",
    "name": "Comfort with ambiguity",
    "owner": null,
    "items": [
      20,
      29,
      32,
      34
    ],
    "d": "Willingness to move while things are still uncertain."
  }
];
const TYPES = {
  "inventor": {
    "name": "Inventor",
    "letter": "I",
    "color": "#B8860B",
    "stage": "Imagine",
    "gap": "exploring unconventional alternatives and fresh possibilities",
    "quad": "Expand · Discover",
    "blurb": "Lights up at the blank page. Sees options everywhere, questions the default and pushes past the first obvious answer.",
    "tagline": "You see ten doors where everyone else sees a wall.",
    "summary": "Inventors come alive at the earliest, loosest moment of a challenge, when nothing is decided and anything could work. You link ideas that don't usually meet, recast tired problems in a new light, and nudge groups past the first answer that shows up. For you, the question \"what else could this be?\" is never finished.",
    "motto": "What if we flipped it the other way round?",
    "superpowerWord": "Possibility"
  },
  "architect": {
    "name": "Architect",
    "letter": "A",
    "color": "#C2410C",
    "stage": "Design",
    "gap": "testing and refining ideas before committing to them",
    "quad": "Expand · Deliver",
    "blurb": "Turns rough sparks into solid designs. Tests assumptions, anticipates what could break and refines until it holds.",
    "tagline": "You turn rough sparks into things that actually work.",
    "summary": "Architects shine in the middle of the journey, when a promising idea exists but isn't ready yet. You shape loose concepts into believable plans, foresee where they might crack, and fold feedback back in until the design stands on its own. You care less about the first draft than about the version that finally holds up.",
    "motto": "Good idea. Now let's make it work.",
    "superpowerWord": "Craft"
  },
  "auditor": {
    "name": "Auditor",
    "letter": "Au",
    "color": "#2F6FDB",
    "stage": "Investigate",
    "gap": "pinning down the underlying problem and gathering enough evidence",
    "quad": "Focus · Discover",
    "blurb": "Finds the real question first. Probes for causes, checks the evidence and keeps the team solving the right problem.",
    "tagline": "You find the real question before anyone wastes time on the wrong answer.",
    "summary": "Auditors do their best work at the start, working out what is really going on. You dig for root causes, check where information came from, and make sure the team is fixing the actual problem rather than a symptom. Where others see a solution waiting, you see an assumption that hasn't been tested.",
    "motto": "Hold on. What are we actually trying to solve?",
    "superpowerWord": "Clarity"
  },
  "operator": {
    "name": "Operator",
    "letter": "O",
    "color": "#12957A",
    "stage": "Launch",
    "gap": "turning a decision into timely, concrete action",
    "quad": "Focus · Deliver",
    "blurb": "Turns decisions into motion. Sets milestones, rallies people and learns fast from what happens in the real world.",
    "tagline": "You turn decisions into motion, and motion into results.",
    "summary": "Operators light up at the finish line of the process, when it's time to make things real. You translate agreements into next steps, rally people around milestones, and learn quickly from what actually happens out in the world. To you, an idea isn't finished until someone can see it working.",
    "motto": "Great. Who's doing what by Friday?",
    "superpowerWord": "Momentum"
  }
};
const BLENDS = {
  "inventor-architect": [
    "The Visionary Builder",
    "You dream big, then you engineer the dream. Ideas don't just appear around you; they get shaped into something real."
  ],
  "inventor-auditor": [
    "The Curious Investigator",
    "You question everything: first what's really wrong, then what's truly possible. A rare mix of imagination and skepticism."
  ],
  "inventor-operator": [
    "The Spark Plug",
    "Idea to action in record time. You imagine boldly and you're also happy to just try it and see."
  ],
  "architect-inventor": [
    "The Inventive Engineer",
    "You love making ideas work, and you're never short of new ones to make work. Craft with a creative streak."
  ],
  "architect-auditor": [
    "The Master Planner",
    "Evidence-based and precise. You build solutions on foundations that have been checked and double-checked."
  ],
  "architect-operator": [
    "The Builder",
    "You design it well and you see it through. Quality and delivery live in the same person."
  ],
  "auditor-inventor": [
    "The Insight Hunter",
    "You find the real problem, then reimagine it. Your 'aha' moments come from looking deeper than anyone else."
  ],
  "auditor-architect": [
    "The Analyst",
    "Rigorous from definition to design. You make sure the right problem gets a well-engineered answer."
  ],
  "auditor-operator": [
    "The Steady Hand",
    "Know the facts, then act decisively. Grounded, reliable and quietly effective."
  ],
  "operator-inventor": [
    "The Catalyst",
    "You make bold things happen fast. Energy and imagination, pointed straight at results."
  ],
  "operator-architect": [
    "The Executor",
    "Plans that work, delivered on time. You turn good designs into shipped reality."
  ],
  "operator-auditor": [
    "The Pragmatist",
    "Facts first, then full speed. You act fast, but rarely blindly."
  ]
};
const PATTERNS = {
  "Distinct primary": "One mind clearly leads. You have a strong, recognisable home base in the creative cycle, and you'll feel most energised when work lets you live there.",
  "Two-mind blend": "Two minds share the lead almost equally. You move fluidly between them, which makes you a natural bridge between those two moments of the process.",
  "Three-mind blend": "Three minds sit close together. You're adaptable across most of the creative cycle, and your one quieter mind is the clearest place to borrow strength from others.",
  "Broadly balanced": "All four minds are within a hair of each other. You can flex into almost any role. The risk is that you never claim one, so name which moment you want to own on each project."
};
const SUBTYPE_AXES = {
  "tempo": {
    "B": {
      "name": "Bold",
      "d": "You're happy to move before every detail is settled. Uncertainty feels like room to play, not a reason to wait."
    },
    "D": {
      "name": "Deliberate",
      "d": "You like the ground to feel solid before you step. You'd rather settle the details than discover them the hard way."
    }
  },
  "range": {
    "F": {
      "name": "Focused",
      "d": "One mind clearly leads. You have a sharp, recognisable style and go deep in your favourite part of the process."
    },
    "V": {
      "name": "Versatile",
      "d": "Your minds sit close together. You shape-shift across the process and can cover for whoever's missing."
    }
  }
};
const SUBTYPES = {
  "inventor": {
    "BF": {
      "name": "The Firestarter",
      "d": "Pure creative ignition. You throw out bold, unfiltered ideas and love chasing them before anyone has a chance to say \"but\"."
    },
    "BV": {
      "name": "The Wildcard",
      "d": "Imaginative and unpredictable in the best way. You dream big, but you'll also roll up your sleeves and test it the same afternoon."
    },
    "DF": {
      "name": "The Daydreamer",
      "d": "A deep, reflective imaginer. Your ideas arrive slowly and fully formed, often in the shower or on a long walk."
    },
    "DV": {
      "name": "The Muse",
      "d": "Thoughtful, curious and broad. You inspire others by asking beautiful questions and connecting dots across the whole project."
    }
  },
  "architect": {
    "BF": {
      "name": "The Rapid Prototyper",
      "d": "You'd rather build version one today than debate it for a week. You refine by making, testing and remaking."
    },
    "BV": {
      "name": "The Tinkerer",
      "d": "Endlessly hands-on and adaptable. You jump between imagining, fixing and shipping, improving everything you touch."
    },
    "DF": {
      "name": "The Perfectionist",
      "d": "A true craftsperson. You stress-test every assumption and won't sign off until it's genuinely excellent."
    },
    "DV": {
      "name": "The Craftsperson",
      "d": "Patient, thorough and well-rounded. You see the whole system and shape it carefully, piece by piece."
    }
  },
  "auditor": {
    "BF": {
      "name": "The Detective",
      "d": "Sharp, fast and forensic. You follow the clues quickly and aren't afraid to name the real problem out loud."
    },
    "BV": {
      "name": "The Scout",
      "d": "You run ahead to check the terrain, then report back. Curious, quick and useful at every stage of the process."
    },
    "DF": {
      "name": "The Scholar",
      "d": "Rigorous and deep. You read the fine print, check the sources and build understanding nobody can poke holes in."
    },
    "DV": {
      "name": "The Navigator",
      "d": "Calm and clear-headed across the whole journey. You keep everyone oriented on what's true and where you're really heading."
    }
  },
  "operator": {
    "BF": {
      "name": "The Trailblazer",
      "d": "All forward motion. You launch, learn and iterate while others are still planning the kickoff."
    },
    "BV": {
      "name": "The Fixer",
      "d": "Resourceful and unflappable. Whatever breaks, you'll find a way to get it moving again."
    },
    "DF": {
      "name": "The Conductor",
      "d": "Organised and precise. You build the plan, set the milestones and make sure every instrument comes in on cue."
    },
    "DV": {
      "name": "The Anchor",
      "d": "Steady and dependable across the board. You bring structure and calm to whatever the team needs next."
    }
  }
};
