// Dimension indices: 0=Network, 1=Growth, 2=Control, 3=Revenue, 4=Competitive, 5=Design

const scenarios = [
  {
    id: 1,
    title: "The Empty Marketplace",
    context: "You're launching Craftly, a platform connecting independent artisan furniture makers with interior designers. You have funding for 18 months. Neither side has signed up yet. The clock is ticking, and every strategic decision you make now will shape the platform's DNA.",
    choices: [
      {
        label: "The Showcase",
        description: "Recruit 50 top artisans first. Pay them a stipend to list their portfolios. Then invite designers to browse.",
        scores: { 0: -10, 1: 10 },
        consequence: "Your curated supply attracts early designer interest, but the stipend burns through 20% of your runway in month one."
      },
      {
        label: "The Anchor Client",
        description: "Partner with 3 large design firms. Guarantee them exclusive access to curated artisans you personally recruit.",
        scores: { 0: 10, 2: 10 },
        consequence: "The design firms bring credibility, but their exclusive demands limit how many artisans you can recruit independently."
      },
      {
        label: "The Trojan Horse",
        description: "Build a free portfolio tool that artisans love on its own. Once you have 500 artisans using it, flip on the marketplace.",
        scores: { 0: -10, 1: -10 },
        consequence: "Artisans love the tool, but some feel blindsided when you introduce the marketplace layer. 15% churn on launch day."
      },
      {
        label: "The Event",
        description: "Host a pop-up design fair. Both sides attend in person. Use the energy to convert attendees to the platform.",
        scores: { 1: -10 },
        consequence: "The event creates genuine connections, but scaling from 200 attendees to 2,000 platform users proves harder than expected."
      }
    ]
  },
  {
    id: 2,
    title: "The Pricing Puzzle",
    context: "Craftly is gaining traction -- 2,000 artisans, 400 designers. You need a revenue model. Artisans are price-sensitive freelancers. Designers bill clients $200/hour and expense tools. The board wants to see a path to revenue, but moving too fast could kill your momentum.",
    choices: [
      {
        label: "Tax the Money Side",
        description: "Charge designers a monthly SaaS subscription ($99/mo). Artisans list for free.",
        scores: { 3: 10, 0: 5 },
        consequence: "Designers grumble but pay -- it's expensable. But some start requesting artisans they've already found work directly."
      },
      {
        label: "Clip the Transaction",
        description: "Take 12% of every commission. Both sides see the fee.",
        scores: { 3: 10, 5: -5 },
        consequence: "Revenue flows immediately, but artisans start quoting designers directly after the first project to avoid the cut."
      },
      {
        label: "Freemium Flywheel",
        description: "Everything free for now. Premium artisan profiles and analytics later. Raise another round to cover the gap.",
        scores: { 3: -10, 1: -5 },
        consequence: "Growth accelerates without friction, but your board is nervous. The next funding round comes with strings attached."
      },
      {
        label: "The Subsidy Flip",
        description: "Pay artisans per completed project for the first 6 months, funded by charging designers a premium placement fee.",
        scores: { 1: 10, 3: 5 },
        consequence: "Artisans flood in for the payouts. But when subsidies end, 40% of them leave -- they came for cash, not community."
      }
    ]
  },
  {
    id: 3,
    title: "The Trust Crisis",
    context: "A designer publicly posts that an artisan delivered work 3 weeks late and below spec. The artisan counters that the designer changed requirements mid-project. Your review system shows both have 4.5+ star ratings. The story is gaining traction on social media, and your community is watching how you respond.",
    choices: [
      {
        label: "The Arbitrator",
        description: "Investigate personally. Interview both parties. Issue a binding ruling and compensate the wronged party from a platform insurance fund.",
        scores: { 2: 10, 5: -10 },
        consequence: "Your ruling satisfies one party but alienates the other. Other users now expect you to arbitrate every dispute."
      },
      {
        label: "The System Builder",
        description: "Use this as the catalyst to build a milestone-based escrow system with documented specs at each stage. Resolve this case manually, but prevent the next one structurally.",
        scores: { 5: 10, 2: 5 },
        consequence: "The new system works but adds friction. Smaller projects suffer from the overhead of milestone documentation."
      },
      {
        label: "The Community Judge",
        description: "Create a peer review panel of experienced users. Let the community establish norms. You provide the tools, they provide the judgment.",
        scores: { 2: -10, 1: -5 },
        consequence: "Community members take the role seriously. But it's slow, and the original dispute festers while the panel is being established."
      },
      {
        label: "The Quiet Diplomat",
        description: "Reach out to both parties privately. Offer a partial refund from your own funds. Ask both to take down public posts. Protect the platform's reputation above all.",
        scores: { 2: 5, 4: 10 },
        consequence: "The fire goes out quickly. But you've set a precedent of paying for silence, and word gets around among power users."
      }
    ]
  },
  {
    id: 4,
    title: "The Copycat",
    context: "A well-funded startup called \"DesignBridge\" launches -- essentially a Craftly clone but with $50M in VC funding. They're offering artisans a 0% commission for the first year and paying designers $500 sign-up bonuses. Three of your top artisans have already multi-homed.",
    choices: [
      {
        label: "Match and Raise",
        description: "Cut your commission to 0% immediately. Launch an artisan loyalty program with escalating benefits for exclusivity.",
        scores: { 4: 10, 1: 10 },
        consequence: "You stem the bleeding, but you've just eliminated your primary revenue stream. The loyalty program costs more than expected."
      },
      {
        label: "Deepen the Moat",
        description: "Ignore pricing games. Invest everything in features that increase switching costs -- integrated project management, client history, reputation portability within your platform only.",
        scores: { 4: -10, 1: -10 },
        consequence: "Your most loyal users love the new features. But casual users -- the ones most tempted by DesignBridge -- don't stick around long enough to use them."
      },
      {
        label: "The Niche Pivot",
        description: "Specialize. Become the platform for sustainable/eco furniture specifically. Let DesignBridge fight for the generic market.",
        scores: { 4: -5, 2: 10 },
        consequence: "The sustainability angle resonates with high-end designers. But you've voluntarily shrunk your addressable market by 70%."
      },
      {
        label: "Embrace Multi-homing",
        description: "Let artisans be on both platforms. Build an aggregator tool that helps artisans manage listings across Craftly and DesignBridge.",
        scores: { 2: -10, 0: -10 },
        consequence: "Artisans love the convenience. But you've just made it easier for them to take Craftly-originated relationships to a cheaper platform."
      }
    ]
  },
  {
    id: 5,
    title: "The Governance Dilemma",
    context: "You discover that 30% of your repeat transactions are happening off-platform. Artisans and designers who met on Craftly are exchanging direct contact info after their first project and cutting you out of subsequent deals. Your revenue model is under threat.",
    choices: [
      {
        label: "Block It",
        description: "Implement message filtering that catches phone numbers and email addresses. Penalize users who attempt to share contact info.",
        scores: { 2: 10, 3: 5 },
        consequence: "Disintermediation drops to 10%, but users resent the surveillance. Your NPS score drops 15 points."
      },
      {
        label: "Make Staying Worth It",
        description: "Build a project management suite, payment protection, and tax documentation that makes on-platform transactions strictly better than off-platform.",
        scores: { 5: 10, 1: -10 },
        consequence: "Users who try the suite love it. But it took 6 months to build, during which disintermediation accelerated."
      },
      {
        label: "Redefine Your Cut",
        description: "Shift to a subscription model. You don't care if they transact off-platform because you're charging for access, not transactions.",
        scores: { 3: 10, 2: -10 },
        consequence: "Revenue becomes predictable. But casual users who only need one project per quarter won't pay a monthly fee."
      },
      {
        label: "Tax the Introduction",
        description: "Charge a finder's fee for the initial match only. After that, they can do what they want. Accept that your value is in discovery, not ongoing facilitation.",
        scores: { 5: -10, 3: -10 },
        consequence: "Users appreciate the honesty. But your revenue per user drops 60% compared to the transaction model."
      }
    ]
  },
  {
    id: 6,
    title: "The Platform Envelopment Threat",
    context: "Shopify announces \"Shopify Artisan\" -- a new feature that lets any Shopify merchant create a furniture listing page with built-in designer discovery. They already have 2 million merchants. They're not targeting you specifically, but their feature overlap is 70%.",
    choices: [
      {
        label: "Go Vertical",
        description: "Double down on what Shopify can't replicate: deep curation, vetting, and quality guarantees. Become the luxury tier.",
        scores: { 2: 10, 4: -5 },
        consequence: "Your 'certified artisan' badge becomes a genuine quality signal. But curation bottlenecks limit your growth to 50 new artisans per month."
      },
      {
        label: "Build on Top of Them",
        description: "Integrate with Shopify. Become a premium layer. Use Shopify Artisan as a funnel for serious designer relationships.",
        scores: { 2: -10, 4: 10 },
        consequence: "The Shopify integration doubles your artisan pipeline. But you're now dependent on a platform that could change its API terms at any time."
      },
      {
        label: "Expand the Battleground",
        description: "Launch Craftly for commercial spaces, hospitality, and real estate staging. Move into segments Shopify isn't designed for.",
        scores: { 4: 10, 3: -10 },
        consequence: "Commercial clients bring bigger contracts. But the sales cycle is 6 months long, and your cash-burn triples during expansion."
      },
      {
        label: "Data Fortress",
        description: "Your advantage is the match data. Build an AI recommendation engine that becomes the moat. Know which artisan styles pair with which designer preferences.",
        scores: { 4: -10, 5: 10 },
        consequence: "Match quality improves 40%. But Shopify has 100x your data volume, and they're investing heavily in ML too."
      }
    ]
  },
  {
    id: 7,
    title: "The Design Tradeoff",
    context: "User research shows two conflicting needs: designers want a curated feed of 10-15 perfect artisan matches (they're busy). Artisans want maximum visibility to every possible designer (they need work). Satisfying one side hurts the other.",
    choices: [
      {
        label: "The Algorithm",
        description: "Build a matching engine. Show designers a curated shortlist. Show artisans their match rate and tips to improve it. Let the machine optimize.",
        scores: { 5: 10 },
        consequence: "Match rates improve, but artisans who don't understand the algorithm feel like they're shouting into a void."
      },
      {
        label: "Designer-First Design",
        description: "Build for the scarce side. Give designers the curated experience. Artisans compete for visibility through quality signals.",
        scores: { 0: 10, 2: 10 },
        consequence: "Designers love it. But the bottom 50% of artisans get almost no visibility, and some start leaving for less curated platforms."
      },
      {
        label: "Two Experiences",
        description: "Build separate interfaces. Designers see curated. Artisans see full market exposure with editorial picks and featured collections.",
        scores: { 5: 5, 2: 5 },
        consequence: "Both sides are happier, but you're now maintaining two products. Development costs double and feature parity becomes a constant headache."
      },
      {
        label: "Let Artisans Pull",
        description: "Give artisans the tools to pitch designers directly with custom proposals. Designers browse when they want, but artisans can proactively reach out.",
        scores: { 0: -10, 2: -10 },
        consequence: "Active artisans thrive. But designers get overwhelmed by unsolicited proposals, and three major design firms threaten to leave."
      }
    ]
  },
  {
    id: 8,
    title: "The Regulation Question",
    context: "The government announces new regulations requiring all freelance marketplaces to verify that independent contractors are truly independent (not disguised employees). Compliance will cost $2M and may disqualify 15% of your artisans who work exclusively through Craftly.",
    choices: [
      {
        label: "Lobby and Delay",
        description: "Join an industry coalition to push back on the regulation. Meanwhile, prepare a minimal compliance plan.",
        scores: { 4: -10, 3: 5 },
        consequence: "The coalition buys 12 months. But when regulation eventually hits, you're no better prepared than day one."
      },
      {
        label: "Over-comply",
        description: "Go beyond the regulation. Build a certification system, provide artisans with business formation tools, and market Craftly as the most legitimate platform.",
        scores: { 2: 10, 5: -10 },
        consequence: "Compliance becomes a marketing advantage. But the cost of maintaining the certification program is ongoing, not one-time."
      },
      {
        label: "Platform Restructure",
        description: "Redesign the platform so artisans are clearly running independent businesses: multiple client relationships, own branding, own pricing.",
        scores: { 5: 10, 2: -10 },
        consequence: "The restructure satisfies regulators. But artisans who relied on Craftly for 90% of their income struggle to diversify."
      },
      {
        label: "Diversify the Model",
        description: "Add a B2B enterprise tier where design firms hire artisan studios (not individuals). Shift toward business-to-business relationships the regulation doesn't cover.",
        scores: { 4: 10, 3: 10 },
        consequence: "The B2B tier brings larger contracts. But you've introduced a new customer segment with completely different needs."
      }
    ]
  },
  {
    id: 9,
    title: "The Network Effects Test",
    context: "Artisans on your platform have started forming informal collectives -- 4-5 artisans teaming up to bid on larger projects that no single artisan could handle. This is driving big commissions but also creating same-side coordination you didn't design for.",
    choices: [
      {
        label: "Formalize It",
        description: "Build a \"Studios\" feature. Let artisans create formal collectives with shared profiles, revenue splitting, and collective ratings.",
        scores: { 0: -10, 1: -10 },
        consequence: "Studios become Craftly's biggest differentiator. But the collectives start negotiating commission rates collectively too."
      },
      {
        label: "Control the Dynamic",
        description: "Cap collective sizes. Require all collective members to maintain individual profiles. You assemble teams algorithmically based on designer needs.",
        scores: { 2: 10, 5: 10 },
        consequence: "Algorithmic team assembly produces better outcomes for designers. But artisans resent losing control over who they work with."
      },
      {
        label: "Monetize the Layer",
        description: "Collectives get access to enterprise-tier projects but pay a higher commission rate. Individual artisans keep the standard rate.",
        scores: { 3: 10, 1: 5 },
        consequence: "The tiered system generates 35% more revenue. But some artisans game it -- forming collectives for the access, then bidding as individuals."
      },
      {
        label: "Stay Neutral",
        description: "Don't build formal tools. Let artisans coordinate however they want. Your platform connects individuals; if they want to team up, that's their business.",
        scores: { 2: -10, 1: -10 },
        consequence: "You save development resources. But informal collectives create quality inconsistency that confuses designers."
      }
    ]
  },
  {
    id: 10,
    title: "The Expansion Decision",
    context: "Craftly is profitable in furniture. You have $10M for expansion. Your board wants growth. Three paths forward -- each with massive implications for Craftly's identity and future. This is the decision that defines what Craftly becomes.",
    choices: [
      {
        label: "Geographic Expansion",
        description: "Launch Craftly in 3 new countries. Same model, new markets. Face the chicken-and-egg problem again but with a proven playbook.",
        scores: { 1: 10, 3: -10 },
        consequence: "Two markets gain traction; one stalls completely. You learn that artisan culture varies more across borders than you expected."
      },
      {
        label: "Category Expansion",
        description: "Add adjacent categories: custom lighting, textiles, ceramics. Same relationship, new verticals. Cross-sell to your existing user base.",
        scores: { 1: -10, 0: 10 },
        consequence: "Designers love one-stop shopping. But quality control across categories proves harder -- your ceramic vetting team doesn't exist yet."
      },
      {
        label: "Platform of Platforms",
        description: "Build Craftly as infrastructure. Let other niche marketplaces run on your matching technology, payment rails, and trust system.",
        scores: { 2: -10, 4: 10 },
        consequence: "Three niche marketplaces sign up. But they want customization you didn't anticipate, and your engineering team is stretched thin."
      },
      {
        label: "Depth Over Breadth",
        description: "Don't expand. Use the $10M to build the most sophisticated collaboration tool in the world. Make Craftly indispensable for your current market.",
        scores: { 4: -10, 2: 10 },
        consequence: "Your existing users are thrilled. But your board is frustrated -- they see a ceiling on your TAM without expansion."
      }
    ]
  }
];

export default scenarios;
