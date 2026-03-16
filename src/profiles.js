const dimensionLabels = [
  { key: 'network', label: 'Network Orientation', low: 'Supply-first', high: 'Demand-first' },
  { key: 'growth', label: 'Growth Philosophy', low: 'Organic', high: 'Subsidized' },
  { key: 'control', label: 'Control Stance', low: 'Open', high: 'Curated' },
  { key: 'revenue', label: 'Revenue Timing', low: 'Grow-first', high: 'Monetize-early' },
  { key: 'competitive', label: 'Competitive Posture', low: 'Defensive', high: 'Offensive' },
  { key: 'design', label: 'Design Philosophy', low: 'Transparency', high: 'Abstraction' },
];

const profiles = [
  {
    id: 'network-architect',
    name: 'The Network Architect',
    color: '#3b82f6',
    condition: (s) => s[0] < 40 && s[1] < 45,
    narrative: "You build from the ground up. Your instinct is to invest in producers and trust that a strong supply side will naturally attract demand. You value quality over speed and believe the best platforms are grown, not bought.",
    blindSpot: "You may underestimate how long the demand side will wait for supply to mature. The best product in the world fails if buyers can't find it.",
    parallel: "Early Airbnb -- obsessing over host quality and professional photography before scaling demand.",
    questions: [
      "When you chose organic growth strategies, what assumptions were you making about how patient your investors would be?",
      "In a winner-take-all market, does quality-first growth give a competitor time to lock in your potential users?",
      "Which of your course cases succeeded with a supply-first approach? Which failed?"
    ]
  },
  {
    id: 'growth-engineer',
    name: 'The Growth Engineer',
    color: '#ef4444',
    condition: (s) => s[1] > 60 && s[4] > 55,
    narrative: "You believe momentum is everything. Your instinct is to spend aggressively, move fast, and worry about unit economics later. You'd rather have 80% market share with thin margins than 20% with fat ones.",
    blindSpot: "Subsidies attract mercenaries, not missionaries. When the subsidies end, do your users stay because they love you, or leave because someone else is paying more?",
    parallel: "Uber's global expansion playbook -- subsidize both sides, blitzscale, worry about profits later.",
    questions: [
      "If DesignBridge matches every subsidy you offer, what's your endgame?",
      "Which users did your subsidies attract? Would they have come eventually without being paid?",
      "Think about the Fasten case -- what role did subsidized growth play in their competitive position?"
    ]
  },
  {
    id: 'governance-guardian',
    name: 'The Governance Guardian',
    color: '#f59e0b',
    condition: (s) => s[2] > 60 && s[5] < 50,
    narrative: "You believe platforms succeed when the rules are clear and the platform owner enforces them. Your instinct is to build trust through visible accountability and to intervene actively when things go wrong.",
    blindSpot: "Over-governance can kill the organic experimentation that makes platforms valuable. The most innovative platform behaviors often emerge from the edges -- the ones you didn't plan for.",
    parallel: "Apple's App Store -- tightly curated, quality-controlled, and willing to reject apps that don't meet standards.",
    questions: [
      "When artisans formed collectives organically, your instinct was to control the dynamic. What might you have lost by doing so?",
      "How do you decide which user behaviors to govern versus which to let evolve?",
      "Think about the Airbnb discrimination case -- was the problem too much governance or too little?"
    ]
  },
  {
    id: 'market-maker',
    name: 'The Market Maker',
    color: '#10b981',
    condition: (s) => s[0] > 55 && s[3] > 55,
    narrative: "You follow the money. Your instinct is to build for the side that pays and to capture value from day one. You believe platforms that don't monetize early never learn the discipline of real unit economics.",
    blindSpot: "The side that pays isn't always the side that creates your platform's core value. Neglecting supply quality in favor of demand revenue can hollow out your marketplace.",
    parallel: "LinkedIn -- monetizing recruiters (demand) while keeping basic access free for professionals (supply).",
    questions: [
      "When you chose to charge designers first, what signal did that send to your artisan community?",
      "In Scenario 5, you chose to monetize disintermediation rather than prevent it. What does that say about where you think your platform's value lies?",
      "Think about ZBJ -- how did their monetization choices shape which side of the market they served best?"
    ]
  },
  {
    id: 'system-designer',
    name: 'The System Designer',
    color: '#8b5cf6',
    condition: (s) => s[5] > 60,
    narrative: "You believe in architecture over intervention. Your instinct is to design systems that guide behavior rather than writing rules that enforce it. If you build the right structure, the right outcomes follow.",
    blindSpot: "Not every problem has an elegant design solution. Sometimes you need a quick, messy human intervention while you build the system. Perfectionism in design can cost you speed.",
    parallel: "Stripe -- building infrastructure so well-designed that it shapes how businesses handle payments without ever writing a policy about it.",
    questions: [
      "When you built the milestone escrow system in Scenario 3, you accepted short-term friction for long-term structural improvement. How do you decide when that tradeoff is worth it?",
      "Can a system fully replace human judgment in governance decisions?",
      "Think about how ZBJ designed its pull/facilitate/match mechanisms. Which of their design choices were structural versus policy-based?"
    ]
  },
  {
    id: 'open-strategist',
    name: 'The Open Strategist',
    color: '#06b6d4',
    condition: (s) => s[2] < 40 && s[1] < 50,
    narrative: "You believe platforms should enable, not control. Your instinct is to give users maximum freedom and let the ecosystem evolve. You trust that open systems attract more innovation than closed ones.",
    blindSpot: "Openness is not free -- it requires a different kind of governance. Without guardrails, your platform can be exploited by the most sophisticated users at the expense of everyone else.",
    parallel: "Early Android -- open ecosystem, manufacturer freedom, rapid adoption, but fragmentation challenges.",
    questions: [
      "When you let artisans multi-home freely, you preserved their freedom but made it easy to take relationships off-platform. Where do you draw the line?",
      "In the regulation scenario, you restructured rather than controlled. What happens when users don't behave the way your restructured system assumed?",
      "Think about Research in Motion -- how did their approach to openness (or lack thereof) affect their platform's competitive position?"
    ]
  },
  {
    id: 'moat-builder',
    name: 'The Defensive Moat Builder',
    color: '#6b7280',
    condition: (s) => s[4] < 40 && s[2] > 55,
    narrative: "You protect what you've built. Your instinct is to deepen switching costs, increase quality, and make your platform irreplaceable rather than fighting for new territory. You believe depth beats breadth.",
    blindSpot: "While you're fortifying your castle, competitors may be building a new city. The moat that protects you today can become the wall that traps you tomorrow.",
    parallel: "Bloomberg Terminal -- so deeply embedded in workflows that switching costs are astronomical, but limited to one vertical.",
    questions: [
      "When Shopify entered your space, you chose to go vertical rather than integrate. What market size are you conceding?",
      "At what point does 'deepening the moat' become 'avoiding hard strategic choices about growth'?",
      "Think about the Uber vs. Didi case -- what role did defensive versus offensive postures play in each market?"
    ]
  },
  {
    id: 'platform-visionary',
    name: 'The Platform Visionary',
    color: 'url(#gradient)',
    isGradient: true,
    condition: (s) => s.every(v => v >= 35 && v <= 65),
    narrative: "You're a situational strategist. Rather than defaulting to one approach, you read each situation and adapt. You see platform strategy as context-dependent, not formula-driven.",
    blindSpot: "Adaptability can mask indecision. The most transformative platform strategies often require committing hard in one direction even when the evidence is ambiguous.",
    parallel: "Satya Nadella's Microsoft -- shifting strategy fluidly from products to platforms to cloud to AI.",
    questions: [
      "Looking back at your 10 choices, can you identify a unifying principle, or did you truly adapt to each scenario independently?",
      "If you had to pick just one of the other profiles to commit to for Craftly's next 5 years, which would it be and why?",
      "Think about the Goldman Sachs case -- did their transformation from product to platform require a consistent strategic identity or adaptive pivoting?"
    ]
  }
];

function getProfile(scores) {
  // Check balanced first
  const balanced = profiles.find(p => p.id === 'platform-visionary');
  if (balanced.condition(scores)) return balanced;

  // Find the profile whose condition matches
  // Try each profile in order of specificity
  for (const profile of profiles) {
    if (profile.id === 'platform-visionary') continue;
    if (profile.condition(scores)) return profile;
  }

  // Fallback: find the dimensions with most extreme deviations and match closest
  const deviations = scores.map((s, i) => ({ index: i, dev: Math.abs(s - 50), value: s }));
  deviations.sort((a, b) => b.dev - a.dev);

  const top = deviations[0];
  // Map extreme dimensions to profiles
  if (top.index === 0 && top.value < 50) return profiles.find(p => p.id === 'network-architect');
  if (top.index === 0 && top.value >= 50) return profiles.find(p => p.id === 'market-maker');
  if (top.index === 1 && top.value > 50) return profiles.find(p => p.id === 'growth-engineer');
  if (top.index === 1 && top.value <= 50) return profiles.find(p => p.id === 'network-architect');
  if (top.index === 2 && top.value > 50) return profiles.find(p => p.id === 'governance-guardian');
  if (top.index === 2 && top.value <= 50) return profiles.find(p => p.id === 'open-strategist');
  if (top.index === 3 && top.value > 50) return profiles.find(p => p.id === 'market-maker');
  if (top.index === 3 && top.value <= 50) return profiles.find(p => p.id === 'network-architect');
  if (top.index === 4 && top.value > 50) return profiles.find(p => p.id === 'growth-engineer');
  if (top.index === 4 && top.value <= 50) return profiles.find(p => p.id === 'moat-builder');
  if (top.index === 5 && top.value > 50) return profiles.find(p => p.id === 'system-designer');
  if (top.index === 5 && top.value <= 50) return profiles.find(p => p.id === 'governance-guardian');

  return balanced;
}

export { dimensionLabels, profiles, getProfile };
