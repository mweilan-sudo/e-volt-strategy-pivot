(function () {
  "use strict";

  var stageSequence = [
    "commitment",
    "finance",
    "supplier",
    "workforce",
    "negotiation",
    "shock",
    "positioning",
  ];

  var simulation = {
    initialMetrics: {
      cash: 1.2,
      debt: 0.9,
      equity: 3.0,
      esg: 38,
      trust: 52,
      ops: 56,
      regulatory: 44,
      workforce: 50,
      market: 46,
      board: 54,
      concentration: 40,
    },
    stages: {
      commitment: {
        title: "Decision Point 1: Commitment Strategy",
        prompt:
          "Eco-Global offers a career-defining contract, but requires 50% EV conversion on a rapid timeline. How do you frame Volt Logistics' initial strategic stance?",
        note:
          "This choice establishes your capital intensity, client dependence, and ESG credibility for the rest of the simulation.",
        options: [
          {
            id: "aggressive-pivot",
            title: "Sign immediately and execute an aggressive EV pivot",
            detail:
              "Take the contract now, announce a fast transition, and signal to the market that Volt intends to lead rather than follow.",
            impacts: [
              "Boosts ESG credibility and client confidence",
              "Raises debt exposure and client concentration",
              "Creates execution pressure before the operating model is ready",
            ],
            delta: {
              cash: 0.8,
              debt: 2.1,
              esg: 16,
              trust: 14,
              ops: -4,
              regulatory: 6,
              market: 10,
              board: -2,
              concentration: 12,
            },
          },
          {
            id: "phased-counter",
            title: "Negotiate a phased conversion with milestones",
            detail:
              "Propose a staged rollout with shared reporting, early down-payment support, and a longer runway to full EV scale.",
            impacts: [
              "Improves trust without overcommitting capital",
              "Strengthens governance credibility with the board",
              "Leaves room for competitors to move faster",
            ],
            delta: {
              cash: 0.5,
              debt: 0.4,
              esg: 10,
              trust: 12,
              ops: 4,
              regulatory: 7,
              market: 7,
              board: 6,
              concentration: 6,
            },
          },
          {
            id: "diesel-optimization",
            title: "Decline and double down on diesel efficiency",
            detail:
              "Protect liquidity, skip the contract, and pursue AI route optimization to make the current fleet cheaper and faster.",
            impacts: [
              "Protects near-term cash and operational focus",
              "Weakens ESG readiness and large-client credibility",
              "Reduces dependence on a single customer",
            ],
            delta: {
              cash: -0.9,
              esg: -6,
              trust: -10,
              ops: 9,
              regulatory: -8,
              market: 5,
              board: 2,
              concentration: -12,
            },
          },
          {
            id: "asset-light-alliance",
            title: "Form an asset-light alliance with an EV fleet partner",
            detail:
              "Pursue the contract through a joint operating model, mixing direct control with outside EV capacity while Volt builds capability.",
            impacts: [
              "Improves flexibility and lowers capital intensity",
              "Adds partner coordination complexity",
              "Signals strategic sophistication to clients and investors",
            ],
            delta: {
              cash: -0.1,
              debt: 0.8,
              esg: 14,
              trust: 9,
              ops: 7,
              regulatory: 9,
              market: 8,
              board: 8,
              concentration: 4,
            },
          },
        ],
      },
      finance: {
        title: "Decision Point 2: Financing Architecture",
        prompt:
          "The strategic direction is set. Now you need a financing structure that keeps the pivot alive long enough to execute.",
        note:
          "This round most directly affects cash flexibility, leverage, and how much patience the board is likely to show later.",
        options: [
          {
            id: "bridge-debt",
            title: "Use a high-interest bridge loan",
            detail:
              "Access cash quickly and preserve ownership, but accept heavier interest expense and tighter operating tolerance.",
            impacts: [
              "Adds immediate liquidity",
              "Pushes debt upward fast",
              "Makes future delays much more dangerous",
            ],
            delta: {
              cash: 1.8,
              debt: 1.8,
              board: -6,
              ops: -5,
            },
          },
          {
            id: "sale-leaseback",
            title: "Use sale-leaseback financing on legacy assets",
            detail:
              "Generate capital by monetizing existing vehicles and facilities while keeping operations moving under lease obligations.",
            impacts: [
              "Improves liquidity with moderate leverage",
              "Adds medium-term operating burden",
              "Preserves strategic control better than outside equity",
            ],
            delta: {
              cash: 1.0,
              debt: 0.9,
              ops: -2,
              board: 1,
            },
          },
          {
            id: "client-copayment",
            title: "Negotiate milestone-based client co-investment",
            detail:
              "Ask Eco-Global to release funds against implementation milestones and shared ESG reporting commitments.",
            impacts: [
              "Aligns the client relationship with execution milestones",
              "Reduces borrowing pressure",
              "Requires strong transparency and delivery discipline",
            ],
            delta: {
              cash: 0.9,
              debt: 0.4,
              trust: 8,
              board: 6,
              ops: 3,
            },
          },
          {
            id: "sustainability-equity",
            title: "Raise equity from a sustainability-focused investor",
            detail:
              "Dilute ownership to secure a stronger cash cushion and signal long-term ESG seriousness to the market.",
            impacts: [
              "Improves cash and balance-sheet strength",
              "Reduces leverage risk",
              "Creates governance expectations around execution quality",
            ],
            delta: {
              cash: 1.4,
              equity: 0.8,
              esg: 5,
              market: 4,
              board: 8,
            },
          },
        ],
      },
      supplier: {
        title: "Decision Point 3: Fleet and Supplier Model",
        prompt:
          "Volt must decide how to source capacity and manage reliability under an uncertain transition timeline.",
        note:
          "This round shapes operational resilience and determines whether your strategy can survive execution shocks.",
        options: [
          {
            id: "budget-vendor",
            title: "Choose the lowest-cost emerging EV vendor",
            detail:
              "Preserve cash by selecting a fast-growing supplier offering aggressive pricing but a limited service track record.",
            impacts: [
              "Improves near-term cash position",
              "Raises execution and uptime risk",
              "Can damage client confidence if delays hit",
            ],
            delta: {
              cash: 0.4,
              ops: -15,
              trust: -6,
              esg: 4,
            },
          },
          {
            id: "tier-one-vendor",
            title: "Choose a tier-one vendor with service guarantees",
            detail:
              "Pay more up front for delivery guarantees, maintenance support, and stronger uptime assumptions.",
            impacts: [
              "Improves reliability and compliance confidence",
              "Consumes more cash early",
              "Signals disciplined execution to stakeholders",
            ],
            delta: {
              cash: -0.6,
              ops: 13,
              trust: 6,
              regulatory: 4,
            },
          },
          {
            id: "mixed-fleet-pilot",
            title: "Build a mixed-fleet pilot before scaling",
            detail:
              "Use a smaller controlled deployment to learn route economics, charging utilization, and maintenance realities.",
            impacts: [
              "Balances learning with moderate risk",
              "Improves workforce readiness",
              "Slows the appearance of full commitment",
            ],
            delta: {
              cash: -0.1,
              ops: 5,
              regulatory: 5,
              workforce: 4,
              market: 3,
            },
          },
          {
            id: "urban-partner",
            title: "Outsource urban EV routes to a specialist partner",
            detail:
              "Protect service levels by using a specialist for dense urban lanes while Volt upgrades its core network.",
            impacts: [
              "Lowers urban execution risk",
              "Adds coordination complexity",
              "Improves market credibility in regulated city routes",
            ],
            delta: {
              cash: 0.2,
              ops: 7,
              trust: 4,
              market: 5,
              board: 1,
              esg: 3,
            },
          },
        ],
      },
      workforce: {
        title: "Decision Point 4: Workforce and Change Management",
        prompt:
          "The fleet plan will succeed or fail through people, not just capital. How do you prepare the organization for the transition?",
        note:
          "This choice affects execution quality, adoption speed, and whether strategy survives day-to-day operations.",
        options: [
          {
            id: "minimal-training",
            title: "Limit training to preserve cash",
            detail:
              "Roll out only the minimum onboarding required and rely on frontline teams to adapt through experience.",
            impacts: [
              "Saves cash in the short run",
              "Raises breakdown and morale risk",
              "Weakens long-term execution discipline",
            ],
            delta: {
              cash: 0.3,
              workforce: -14,
              ops: -9,
              trust: -2,
            },
          },
          {
            id: "ev-academy",
            title: "Create an internal EV operations academy",
            detail:
              "Invest in maintenance training, driver support, dispatch redesign, and a visible transition capability for the whole company.",
            impacts: [
              "Builds strong execution capacity",
              "Consumes cash early",
              "Strengthens board confidence in the transformation",
            ],
            delta: {
              cash: -0.5,
              workforce: 18,
              ops: 10,
              board: 4,
            },
          },
          {
            id: "targeted-transition-team",
            title: "Hire a transition lead and train critical teams first",
            detail:
              "Focus capability-building on dispatch, maintenance, and finance rather than attempting a full-company program at once.",
            impacts: [
              "Balances cash discipline and execution readiness",
              "Improves regulatory planning quality",
              "Builds a manageable implementation core",
            ],
            delta: {
              cash: -0.25,
              workforce: 11,
              ops: 7,
              regulatory: 6,
            },
          },
          {
            id: "labor-partnership",
            title: "Negotiate a labor partnership with incentive pay",
            detail:
              "Create a shared transition agreement with measurable productivity and adoption incentives for the workforce.",
            impacts: [
              "Improves alignment and morale",
              "Adds cash cost but reduces friction",
              "Supports more stable rollout conditions",
            ],
            delta: {
              cash: -0.35,
              workforce: 14,
              trust: 5,
              ops: 6,
              board: 3,
            },
          },
        ],
      },
      negotiation: {
        title: "Decision Point 5: Commercial Strategy",
        prompt:
          "Eco-Global is ready to finalize commercial terms. Your contract design will determine growth quality as much as revenue size.",
        note:
          "This round alters revenue stability, dependence on a single client, and how much strategic room Volt keeps for the future.",
        options: [
          {
            id: "exclusive-scale",
            title: "Accept exclusivity for long-term volume security",
            detail:
              "Lock in the anchor client with guaranteed volume, even if the contract narrows your ability to diversify quickly.",
            impacts: [
              "Strengthens trust and volume certainty",
              "Raises concentration risk sharply",
              "Can improve scale economics if execution holds",
            ],
            delta: {
              cash: 0.5,
              trust: 12,
              market: 10,
              board: 2,
              concentration: 18,
            },
          },
          {
            id: "milestone-payments",
            title: "Use milestone-based payments and shared dashboards",
            detail:
              "Tie commercial payments to delivery milestones and ongoing ESG transparency rather than pure volume promises.",
            impacts: [
              "Improves liquidity and partnership quality",
              "Rewards disciplined execution",
              "Keeps concentration risk moderate instead of extreme",
            ],
            delta: {
              cash: 0.8,
              trust: 10,
              esg: 4,
              board: 5,
              concentration: 5,
            },
          },
          {
            id: "premium-pricing",
            title: "Push for premium green pricing with penalties",
            detail:
              "Charge for ESG value and service quality, accepting that the client relationship may become more transactional.",
            impacts: [
              "Improves margin potential",
              "Can pressure trust if results wobble",
              "Signals confidence to the market",
            ],
            delta: {
              cash: 1.0,
              trust: -4,
              market: -3,
              board: 2,
              concentration: 3,
            },
          },
          {
            id: "portfolio-flexibility",
            title: "Preserve pricing and portfolio flexibility",
            detail:
              "Keep Eco-Global important but not dominant, protecting space to grow other accounts and product lines.",
            impacts: [
              "Reduces client dependence",
              "Improves long-term strategic flexibility",
              "Sacrifices some short-term certainty",
            ],
            delta: {
              cash: 0.3,
              trust: 2,
              market: 6,
              board: 4,
              concentration: -10,
            },
          },
        ],
      },
      positioning: {
        title: "Decision Point 7: Next-Year Positioning",
        prompt:
          "The immediate transition period is ending. How should Volt define itself in the market going forward?",
        note:
          "This final strategic choice determines how the company converts operational experience into a defensible market identity.",
        options: [
          {
            id: "premium-green-carrier",
            title: "Position Volt as a premium green carrier",
            detail:
              "Lead with ESG performance, high-service reliability, and enterprise clients willing to pay for lower-emission delivery.",
            impacts: [
              "Strengthens ESG and market identity",
              "Requires continued execution discipline",
              "Can deepen concentration if not paired with diversification",
            ],
            delta: {
              cash: 0.4,
              esg: 10,
              market: 8,
              trust: 5,
              board: 2,
              concentration: 4,
            },
          },
          {
            id: "balanced-transition-partner",
            title: "Position Volt as a balanced transition partner",
            detail:
              "Blend cost discipline, compliance readiness, and flexible fleet design for clients migrating gradually toward greener logistics.",
            impacts: [
              "Improves trust and regulatory readiness",
              "Supports a durable transition narrative",
              "Balances growth with resilience",
            ],
            delta: {
              cash: 0.5,
              esg: 6,
              market: 6,
              trust: 8,
              regulatory: 5,
              board: 4,
              concentration: -4,
            },
          },
          {
            id: "efficiency-leader",
            title: "Position Volt as the efficiency leader",
            detail:
              "Compete on network performance, route efficiency, and pragmatic fleet economics rather than a pure ESG story.",
            impacts: [
              "Improves operating leverage and cost discipline",
              "Can limit ESG upside",
              "Supports diversified client growth",
            ],
            delta: {
              cash: 0.7,
              ops: 6,
              market: 4,
              esg: -3,
              concentration: -6,
              board: 2,
            },
          },
          {
            id: "platform-logistics",
            title: "Position Volt as a data-driven logistics platform",
            detail:
              "Invest in routing intelligence, partner orchestration, and analytics so Volt competes as a network platform rather than only a carrier.",
            impacts: [
              "Improves market differentiation",
              "Raises workforce and operating demands",
              "Supports stronger long-term scale potential",
            ],
            delta: {
              cash: 0.3,
              ops: 8,
              market: 9,
              workforce: 4,
              board: 6,
              trust: 3,
              concentration: -3,
            },
          },
        ],
      },
    },
    shocks: {
      "supply-delay": {
        title: "Decision Point 6: External Shock - Supplier Delays",
        prompt:
          "Battery and fleet deliveries slip by eight weeks. Eco-Global wants reassurance, and your financing model is now under pressure.",
        note:
          "This shock tests operational resilience, vendor discipline, and whether financing assumptions can survive execution slippage.",
        options: [
          {
            id: "dual-source",
            title: "Activate a backup supplier and re-sequence routes",
            detail:
              "Spend extra now to preserve service reliability and protect the client relationship while the delayed units catch up.",
            impacts: [
              "Improves execution resilience",
              "Costs cash immediately",
              "Strengthens trust under pressure",
            ],
            delta: {
              cash: -0.5,
              ops: 10,
              trust: 8,
              board: 2,
            },
          },
          {
            id: "accept-delay",
            title: "Accept the delay and ask the client for patience",
            detail:
              "Conserve cash and hope relationship strength is enough to keep the contract intact while the vendor catches up.",
            impacts: [
              "Protects short-term cash",
              "Hurts reliability and trust if patience runs out",
              "Leaves the board uneasy",
            ],
            delta: {
              cash: 0.2,
              ops: -8,
              trust: -10,
              board: -4,
            },
          },
          {
            id: "outsource-gap",
            title: "Bridge the gap with a specialized subcontractor",
            detail:
              "Use a temporary premium subcontractor for critical lanes while preserving the strategic timeline with Eco-Global.",
            impacts: [
              "Stabilizes client-facing service",
              "Adds cost and coordination complexity",
              "Improves market credibility if executed cleanly",
            ],
            delta: {
              cash: -0.3,
              ops: 6,
              trust: 4,
              market: 4,
            },
          },
          {
            id: "renegotiate-scope",
            title: "Renegotiate scope and reset the implementation plan",
            detail:
              "Trade some near-term credibility for a more realistic delivery roadmap and lower execution stress.",
            impacts: [
              "Improves governance realism",
              "May reduce market momentum",
              "Protects the operating model from collapse",
            ],
            delta: {
              cash: 0.1,
              ops: 4,
              trust: -3,
              board: 6,
              market: -2,
            },
          },
        ],
      },
      "diesel-ban": {
        title: "Decision Point 6: External Shock - Urban Diesel Restriction",
        prompt:
          "A major city moves faster than expected and restricts diesel access to the downtown core, threatening profitable urban routes.",
        note:
          "This shock tests regulatory readiness, route flexibility, and whether Volt treated sustainability as strategy or as a side issue.",
        options: [
          {
            id: "urban-microhub",
            title: "Create an urban micro-hub and last-mile EV model",
            detail:
              "Shift downtown service through a micro-hub and partner-supported low-emission delivery network.",
            impacts: [
              "Improves regulatory readiness and ESG profile",
              "Requires cash and coordination",
              "Can protect premium urban revenue",
            ],
            delta: {
              cash: -0.4,
              regulatory: 12,
              esg: 8,
              market: 5,
            },
          },
          {
            id: "exit-urban",
            title: "Exit the restricted urban routes",
            detail:
              "Protect the broader company by abandoning constrained lanes rather than stretching resources to adapt quickly.",
            impacts: [
              "Preserves cash in the short term",
              "Reduces market position and trust",
              "Signals strategic retrenchment",
            ],
            delta: {
              cash: 0.2,
              market: -10,
              trust: -6,
              board: -2,
            },
          },
          {
            id: "permit-lobby",
            title: "Pursue temporary permits while accelerating compliance",
            detail:
              "Buy time through policy engagement, but commit publicly to a fast adaptation plan to avoid looking reactive.",
            impacts: [
              "Moderately improves regulatory standing",
              "Helps preserve trust if communicated well",
              "Leaves some policy risk unresolved",
            ],
            delta: {
              cash: -0.1,
              regulatory: 7,
              trust: 3,
              board: 3,
            },
          },
          {
            id: "acquire-ev-capacity",
            title: "Acquire a small EV urban operator",
            detail:
              "Use acquisition rather than internal conversion to gain immediate compliant capacity in dense city routes.",
            impacts: [
              "Accelerates compliance and capability",
              "Uses significant cash",
              "Improves market position if integration works",
            ],
            delta: {
              cash: -0.7,
              regulatory: 10,
              market: 8,
              ops: 4,
              board: 1,
            },
          },
        ],
      },
      "ev-subsidy": {
        title: "Decision Point 6: External Shock - EV Incentive Window",
        prompt:
          "A new federal EV incentive unexpectedly becomes available and can cover a meaningful share of fleet conversion costs if Volt moves fast.",
        note:
          "Positive shocks still require strategic discipline. The question is whether you turn the subsidy into durable advantage or just temporary relief.",
        options: [
          {
            id: "accelerate-conversion",
            title: "Accelerate conversion and lock in the subsidy",
            detail:
              "Use the incentive to move faster, deepen ESG differentiation, and capture a stronger first-mover position.",
            impacts: [
              "Improves ESG and market standing quickly",
              "Still requires strong execution capacity",
              "Can reduce future regulatory exposure",
            ],
            delta: {
              cash: 0.8,
              esg: 10,
              market: 7,
              regulatory: 5,
            },
          },
          {
            id: "repair-balance-sheet",
            title: "Use the subsidy to repair the balance sheet",
            detail:
              "Prioritize debt reduction and liquidity protection rather than pure expansion speed.",
            impacts: [
              "Improves leverage and board confidence",
              "Creates less visible market momentum",
              "Builds resilience for later moves",
            ],
            delta: {
              cash: 0.5,
              debt: -0.8,
              board: 6,
              market: -1,
            },
          },
          {
            id: "invest-in-capabilities",
            title: "Invest the subsidy in charging and workforce capabilities",
            detail:
              "Use the policy window to strengthen the operating system underneath the transition rather than only buying more vehicles.",
            impacts: [
              "Improves long-term execution quality",
              "Builds workforce and operational resilience",
              "Creates less immediate external signaling",
            ],
            delta: {
              cash: 0.1,
              ops: 8,
              workforce: 8,
              board: 4,
            },
          },
          {
            id: "share-savings",
            title: "Pass some savings to the client to deepen the relationship",
            detail:
              "Trade a portion of the windfall for stronger trust, longer commitments, and higher switching costs for the client.",
            impacts: [
              "Improves client trust materially",
              "Uses some financial upside for relationship strength",
              "Can reinforce concentration if unchecked",
            ],
            delta: {
              cash: 0.2,
              trust: 10,
              market: 3,
              concentration: 4,
            },
          },
        ],
      },
      "client-renegotiation": {
        title: "Decision Point 6: External Shock - Client Renegotiation Pressure",
        prompt:
          "Eco-Global notices how dependent Volt has become on the account and presses for better pricing, tighter SLAs, and deeper reporting access.",
        note:
          "This shock tests bargaining power. Concentration creates vulnerability even when revenue growth initially looks strong.",
        options: [
          {
            id: "accept-terms",
            title: "Accept the tougher terms to preserve volume",
            detail:
              "Protect revenue continuity now, even if the account becomes less attractive and more controlling.",
            impacts: [
              "Maintains trust and volume",
              "Weakens long-term bargaining leverage",
              "Raises dependence on one customer",
            ],
            delta: {
              cash: 0.2,
              trust: 5,
              concentration: 10,
              board: -3,
            },
          },
          {
            id: "trade-visibility-for-price",
            title: "Trade more transparency for better pricing",
            detail:
              "Open your dashboards and operating metrics further, but protect economic value in return.",
            impacts: [
              "Improves trust and governance alignment",
              "Moderates pricing pressure",
              "Requires confidence in your operating discipline",
            ],
            delta: {
              cash: 0.5,
              trust: 8,
              board: 4,
              concentration: 3,
            },
          },
          {
            id: "rebalance-portfolio",
            title: "Push back and accelerate diversification",
            detail:
              "Accept some short-term tension with Eco-Global while shifting leadership attention toward other accounts and channels.",
            impacts: [
              "Reduces concentration risk",
              "Can weaken the client relationship temporarily",
              "Improves long-term strategic autonomy",
            ],
            delta: {
              cash: -0.1,
              trust: -5,
              market: 7,
              concentration: -14,
              board: 5,
            },
          },
          {
            id: "walk-from-bad-deal",
            title: "Signal willingness to walk from a bad deal",
            detail:
              "Protect margin discipline and autonomy, even if that risks a visible setback in the flagship relationship.",
            impacts: [
              "Strengthens board discipline if justified",
              "Risks revenue and trust immediately",
              "Can improve future bargaining position if executed credibly",
            ],
            delta: {
              cash: -0.4,
              trust: -9,
              board: 6,
              concentration: -10,
              market: 2,
            },
          },
        ],
      },
      "price-war": {
        title: "Decision Point 6: External Shock - Competitor Price War",
        prompt:
          "A rival launches an aggressive carbon-neutral service bundle and undercuts major accounts, forcing Volt to defend its position.",
        note:
          "This shock tests market positioning and whether your strategy created enough differentiation to avoid competing only on price.",
        options: [
          {
            id: "match-price",
            title: "Match the competitor's price to protect share",
            detail:
              "Defend the book of business immediately, even if the economics become less attractive in the near term.",
            impacts: [
              "Protects client retention in the short run",
              "Weakens financial quality",
              "Signals limited differentiation if overused",
            ],
            delta: {
              cash: -0.4,
              trust: 4,
              market: 4,
              board: -4,
            },
          },
          {
            id: "differentiate-service",
            title: "Defend through service, transparency, and reliability",
            detail:
              "Refuse a race to the bottom and emphasize execution quality, reporting, and lower switching risk for enterprise clients.",
            impacts: [
              "Improves trust and premium positioning",
              "May sacrifice some price-sensitive share",
              "Strengthens long-term brand quality",
            ],
            delta: {
              cash: 0.1,
              trust: 8,
              market: 2,
              board: 3,
            },
          },
          {
            id: "bundle-analytics",
            title: "Bundle routing analytics and emissions reporting",
            detail:
              "Use data and insight rather than simple price competition to make Volt harder to compare directly against the rival.",
            impacts: [
              "Improves market differentiation",
              "Strengthens client trust",
              "Requires stronger operating sophistication",
            ],
            delta: {
              cash: -0.1,
              trust: 6,
              market: 8,
              ops: 4,
              board: 2,
            },
          },
          {
            id: "segment-clients",
            title: "Segment accounts and defend only strategic clients",
            detail:
              "Protect key relationships, let lower-value accounts churn, and focus resources where Volt can sustain advantage.",
            impacts: [
              "Protects overall economics",
              "May reduce total market share",
              "Improves strategic focus under pressure",
            ],
            delta: {
              cash: 0.3,
              market: -3,
              board: 5,
              concentration: -4,
            },
          },
        ],
      },
    },
    outcomes: {
      "green-unicorn": {
        name: "The Green Unicorn",
        lesson:
          "Bold transformation can pay off when financing, execution, and policy awareness align at the same time.",
        analysis:
          "Volt converted ESG pressure into a premium strategic position without letting leverage or delivery risk overwhelm the operating model.",
        flag:
          "You built a high-growth, high-credibility transition with strong market upside.",
      },
      "debt-spiral": {
        name: "The Debt Spiral",
        lesson:
          "Growth without capital discipline can turn a promising market opportunity into a balance-sheet crisis.",
        analysis:
          "Volt pursued scale, but leverage and execution risk compounded faster than the company could convert investment into reliable cash flow.",
        flag:
          "Your strategy was ambitious, but the capital structure became the story.",
      },
      "obsolete-model": {
        name: "The Obsolete Model",
        lesson:
          "Operational efficiency is not enough when regulation and customer expectations are moving faster than the business model.",
        analysis:
          "Volt delayed or diluted the transition to the point that outside conditions overtook internal improvements.",
        flag:
          "The company optimized yesterday's model while tomorrow's rules arrived early.",
      },
      "execution-edge": {
        name: "The Execution Edge",
        lesson:
          "In turbulent markets, disciplined execution and organizational readiness can become the most durable source of advantage.",
        analysis:
          "Volt may not have looked the boldest at every step, but it built a resilient operating system capable of turning strategy into reliable delivery.",
        flag:
          "Execution quality became your moat.",
      },
      "negotiated-advantage": {
        name: "The Negotiated Advantage",
        lesson:
          "Strong partnerships are strategic assets when leaders use transparency and structure to lower risk without surrendering growth.",
        analysis:
          "Volt used governance, client trust, and disciplined pacing to create an attractive transition without overextending the company.",
        flag:
          "You won through relationship design, not just fleet design.",
      },
      "platform-scale": {
        name: "The Platform Scale-Up",
        lesson:
          "A logistics firm can create advantage by becoming an orchestration platform, not just a carrier with different vehicles.",
        analysis:
          "Volt translated transition decisions into data, network, and workforce capabilities that support broader scaling logic.",
        flag:
          "Your company became more scalable than the original contract required.",
      },
      "client-capture": {
        name: "The Client Capture Trap",
        lesson:
          "A flagship customer can accelerate growth, but overdependence weakens bargaining power and strategic autonomy.",
        analysis:
          "Volt built revenue strength, then discovered that concentration risk can quietly erode strategic control.",
        flag:
          "The company grew, but the client gained too much leverage over the future.",
      },
      "balanced-transition": {
        name: "The Balanced Transition",
        lesson:
          "Long-term advantage often comes from balancing speed, resilience, and stakeholder alignment rather than maximizing one dimension alone.",
        analysis:
          "Volt built a credible transition path that avoided major breakdowns, even if it did not dominate every strategic metric.",
        flag:
          "You produced a durable, defensible strategy instead of a dramatic one.",
      },
      "fragile-balance": {
        name: "The Fragile Balance",
        lesson:
          "A strategy can remain alive without becoming strong if tradeoffs are managed reactively instead of coherently.",
        analysis:
          "Volt avoided collapse, but too many choices pulled in competing directions, leaving the company exposed to future shocks.",
        flag:
          "The business survived, but it did not fully resolve its core strategic tensions.",
      },
    },
    riskOptions: [
      {
        id: "risk-1",
        value: "yes",
        label:
          "Yes. External shocks, policy shifts, and competitor behavior were treated as strategic variables rather than background noise.",
        feedback:
          "Strong answer. In this simulation, external conditions changed the economics of multiple paths, not just the timing.",
      },
      {
        id: "risk-2",
        value: "partly",
        label:
          "Partly. I considered them, but internal execution and financing were still my dominant focus.",
        feedback:
          "Reasonable, but incomplete. Strategy improves when leaders connect internal capability to external volatility on the same dashboard.",
      },
      {
        id: "risk-3",
        value: "no",
        label:
          "No. The company should focus mainly on variables it can directly control.",
        feedback:
          "That understates a major lesson here. Strategy fails when leaders ignore policy, incentives, regulation, and rival behavior.",
      },
      {
        id: "risk-4",
        value: "late",
        label:
          "Only after the shock event appeared. Before that, I treated the environment as mostly stable.",
        feedback:
          "This is a common trap. By the time external change becomes obvious, the best response options are often narrower and more expensive.",
      },
    ],
    ethicsOptions: [
      {
        id: "ethics-1",
        value: "balanced",
        label:
          "Leadership should pursue a path that keeps the firm viable while building a credible transition toward sustainability.",
        feedback:
          "Best strategic fit. Durable leadership treats profitability and sustainability as design constraints to integrate, not a binary choice.",
      },
      {
        id: "ethics-2",
        value: "profit",
        label:
          "Short-term profitability should dominate, even if sustainability must wait.",
        feedback:
          "This may protect current earnings, but it can leave the firm vulnerable when regulation or customer expectations accelerate.",
      },
      {
        id: "ethics-3",
        value: "sustainability",
        label:
          "Sustainability should dominate immediately, even if the firm becomes financially unstable in the short run.",
        feedback:
          "Values matter, but a collapsing firm cannot sustain change for long. Strategy still needs a viable operating model.",
      },
      {
        id: "ethics-4",
        value: "shareholder-only",
        label:
          "Leadership's only real duty is to maximize shareholder return and let the market settle the rest.",
        feedback:
          "This ignores the strategic reality that regulation, talent, customer behavior, and capital access all respond to ESG credibility now.",
      },
    ],
  };

  function createEmptyDebriefOptionOrder() {
    return {
      financial: null,
      risk: null,
      ethics: null,
      priority: null,
    };
  }

  function cloneMetrics(metrics) {
    return JSON.parse(JSON.stringify(metrics));
  }

  function createInitialState() {
    return {
      currentScreen: "screen-intro",
      currentStageIndex: 0,
      selectedChoices: {},
      metrics: cloneMetrics(simulation.initialMetrics),
      shockId: null,
      outcomeId: null,
      debriefSubmitted: false,
      debriefOptionOrder: createEmptyDebriefOptionOrder(),
    };
  }

  var state = createInitialState();
  var screens = [
    "screen-intro",
    "screen-decision",
    "screen-outcome",
    "screen-debrief",
    "screen-complete",
  ];

  var elements = {
    main: document.getElementById("main-content"),
    progressFill: document.getElementById("progress-fill"),
    stepIndicator: document.getElementById("step-indicator"),
    statusMessage: document.getElementById("status-message"),
    startButton: document.getElementById("start-button"),
    decisionStepLabel: document.getElementById("decision-step-label"),
    decisionTitle: document.getElementById("decision-title"),
    decisionContext: document.getElementById("decision-context"),
    decisionMetrics: document.getElementById("decision-metrics"),
    decisionLog: document.getElementById("decision-log"),
    decisionSupportNote: document.getElementById("decision-support-note"),
    decisionGrid: document.getElementById("choice-grid-decision"),
    outcomeTitle: document.getElementById("outcome-title"),
    outcomeSummary: document.getElementById("outcome-summary"),
    outcomeMetrics: document.getElementById("outcome-metrics"),
    outcomeLesson: document.getElementById("outcome-lesson"),
    outcomeAnalysis: document.getElementById("outcome-analysis"),
    outcomeFlag: document.getElementById("outcome-flag"),
    toDebriefButton: document.getElementById("to-debrief-button"),
    financialQuestion: document.getElementById("financial-question"),
    financialOptions: document.getElementById("financial-options"),
    riskQuestion: document.getElementById("risk-question"),
    riskOptions: document.getElementById("risk-options"),
    ethicsOptions: document.getElementById("ethics-options"),
    priorityQuestion: document.getElementById("priority-question"),
    priorityOptions: document.getElementById("priority-options"),
    debriefForm: document.getElementById("debrief-form"),
    financialFeedback: document.getElementById("financial-feedback"),
    riskFeedback: document.getElementById("risk-feedback"),
    ethicsFeedback: document.getElementById("ethics-feedback"),
    priorityFeedback: document.getElementById("priority-feedback"),
    formError: document.getElementById("form-error"),
    completionOutcomeName: document.getElementById("completion-outcome-name"),
    completionSummary: document.getElementById("completion-summary"),
    completionScore: document.getElementById("completion-score"),
    restartButton: document.getElementById("restart-button"),
  };

  function clampNumber(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function average(values) {
    return values.reduce(function (sum, value) {
      return sum + value;
    }, 0) / values.length;
  }

  function formatCurrencyMillions(value) {
    var sign = value < 0 ? "-" : "";
    return sign + "$" + Math.abs(value).toFixed(2) + "M";
  }

  function formatPercent(value) {
    return value.toFixed(1) + "%";
  }

  function formatRatio(value) {
    return value.toFixed(2);
  }

  function getCurrentStageId() {
    return stageSequence[state.currentStageIndex];
  }

  function getStageDefinition(stageId) {
    if (stageId === "shock") {
      if (!state.shockId) {
        state.shockId = determineShockId();
      }

      return simulation.shocks[state.shockId];
    }

    return simulation.stages[stageId];
  }

  function getShockLabel(shockId) {
    return simulation.shocks[shockId].title.replace("Decision Point 6: External Shock - ", "");
  }

  function getChoiceByStage(stageId) {
    var definition = getStageDefinition(stageId);
    var selectedId = state.selectedChoices[stageId];

    if (!selectedId) {
      return null;
    }

    return definition.options.find(function (option) {
      return option.id === selectedId;
    }) || null;
  }

  function determineShockId() {
    var metrics = state.metrics;

    if (metrics.debt >= 3.2 || metrics.ops <= 48) {
      return "supply-delay";
    }

    if (metrics.regulatory <= 40 || (metrics.esg <= 40 && metrics.market < 55)) {
      return "diesel-ban";
    }

    if (metrics.esg >= 68 && metrics.trust >= 68) {
      return "ev-subsidy";
    }

    if (metrics.concentration >= 60 && metrics.trust <= 60) {
      return "client-renegotiation";
    }

    return "price-war";
  }

  function computeDerivedMetrics(metrics) {
    var ratio = metrics.equity > 0 ? metrics.debt / metrics.equity : 9.99;
    var resilience = average([
      metrics.ops,
      metrics.regulatory,
      metrics.workforce,
      100 - metrics.concentration,
    ]);
    var margin =
      12 +
      (metrics.ops - 50) * 0.14 +
      (metrics.market - 50) * 0.08 +
      (metrics.trust - 50) * 0.06 +
      (metrics.esg - 50) * 0.04 -
      metrics.debt * 1.5 -
      (metrics.concentration - 50) * 0.05;
    var companyValue =
      4 +
      metrics.market * 0.045 +
      metrics.trust * 0.03 +
      metrics.ops * 0.03 +
      metrics.esg * 0.02 +
      metrics.board * 0.01 +
      metrics.cash * 0.6 -
      metrics.debt * 0.7 -
      metrics.concentration * 0.01;

    return {
      ratio: clampNumber(ratio, 0, 9.99),
      resilience: clampNumber(resilience, 0, 100),
      margin: clampNumber(margin, -6, 24),
      companyValue: clampNumber(companyValue, 0.5, 16),
    };
  }

  function computeOutcomeId(metrics, derived) {
    if (
      metrics.esg >= 72 &&
      derived.margin >= 17 &&
      derived.ratio <= 0.85 &&
      metrics.trust >= 68
    ) {
      return "green-unicorn";
    }

    if (derived.ratio > 1.5 && derived.margin < 6) {
      return "debt-spiral";
    }

    if (metrics.regulatory < 45 && metrics.esg < 50 && derived.margin < 10) {
      return "obsolete-model";
    }

    if (derived.resilience >= 72 && derived.margin >= 15 && metrics.concentration < 55) {
      return "execution-edge";
    }

    if (metrics.trust >= 72 && metrics.board >= 68 && derived.ratio <= 0.9) {
      return "negotiated-advantage";
    }

    if (metrics.market >= 70 && metrics.ops >= 68 && metrics.workforce >= 62) {
      return "platform-scale";
    }

    if (metrics.concentration >= 70 && metrics.trust < 60) {
      return "client-capture";
    }

    if (derived.margin >= 12 && derived.ratio <= 1.1) {
      return "balanced-transition";
    }

    return "fragile-balance";
  }

  function getOutcomeSnapshot() {
    var metrics = state.metrics;
    var derived = computeDerivedMetrics(metrics);
    var outcomeId = computeOutcomeId(metrics, derived);

    return {
      metrics: metrics,
      derived: derived,
      outcomeId: outcomeId,
      outcome: simulation.outcomes[outcomeId],
      shockLabel: getShockLabel(state.shockId || determineShockId()),
    };
  }

  function getMetricDashboardRows(metrics) {
    var derived = computeDerivedMetrics(metrics);

    return [
      { label: "Cash Position", value: formatCurrencyMillions(metrics.cash) },
      { label: "Debt-to-Equity", value: formatRatio(derived.ratio) },
      { label: "ESG Readiness", value: Math.round(metrics.esg) + "/100" },
      { label: "Client Trust", value: Math.round(metrics.trust) + "/100" },
      { label: "Operational Reliability", value: Math.round(metrics.ops) + "/100" },
      { label: "Regulatory Readiness", value: Math.round(metrics.regulatory) + "/100" },
      { label: "Workforce Readiness", value: Math.round(metrics.workforce) + "/100" },
      { label: "Concentration Risk", value: Math.round(metrics.concentration) + "/100" },
    ];
  }

  function buildDecisionLog() {
    return stageSequence
      .filter(function (stageId) {
        return stageId !== "shock" && !!state.selectedChoices[stageId];
      })
      .map(function (stageId) {
        var definition = simulation.stages[stageId];
        var choice = getChoiceByStage(stageId);
        return definition.title.replace("Decision Point ", "Round ") + ": " + choice.title;
      })
      .concat(
        state.selectedChoices.shock
          ? [
              getStageDefinition("shock").title.replace("Decision Point 6: ", "") +
                ": " +
                getChoiceByStage("shock").title,
            ]
          : []
      );
  }

  function getStatusConfig(screenId) {
    if (screenId === "screen-intro") {
      return { index: 1, total: 10, message: "Scenario ready." };
    }

    if (screenId === "screen-decision") {
      return {
        index: state.currentStageIndex + 2,
        total: 10,
        message: "Work through the next executive decision round.",
      };
    }

    if (screenId === "screen-outcome") {
      return { index: 9, total: 10, message: "Review your strategic outcome dashboard." };
    }

    if (screenId === "screen-debrief") {
      return { index: 10, total: 10, message: "Complete the debrief to record completion." };
    }

    return { index: 10, total: 10, message: "Scenario completed and recorded." };
  }

  function setStatus(screenId) {
    var config = getStatusConfig(screenId);
    var percent = (config.index / config.total) * 100;

    elements.progressFill.style.width = percent + "%";
    elements.stepIndicator.textContent =
      "Step " + config.index + " of " + config.total;
    elements.statusMessage.textContent = config.message;
  }

  function updateScorm() {
    var payload = JSON.stringify({
      currentScreen: state.currentScreen,
      currentStageIndex: state.currentStageIndex,
      selectedChoices: state.selectedChoices,
      metrics: state.metrics,
      shockId: state.shockId,
      outcomeId: state.outcomeId,
      debriefSubmitted: state.debriefSubmitted,
      debriefOptionOrder: state.debriefOptionOrder,
    });

    if (window.ScormDriver) {
      window.ScormDriver.setLocation(state.currentScreen);
      window.ScormDriver.saveProgress(payload);
    }
  }

  function focusPanel(screenId) {
    var heading = document.querySelector("#" + screenId + " h2");

    if (!heading) {
      elements.main.focus();
      return;
    }

    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  function showScreen(screenId) {
    screens.forEach(function (id) {
      var panel = document.getElementById(id);
      panel.classList.toggle("panel--active", id === screenId);
    });

    state.currentScreen = screenId;
    setStatus(screenId);
    updateScorm();
    focusPanel(screenId);
  }

  function resetScenarioState() {
    state = createInitialState();
  }

  function applyDelta(delta) {
    Object.keys(delta).forEach(function (key) {
      if (key === "cash" || key === "debt" || key === "equity") {
        state.metrics[key] = Number((state.metrics[key] + delta[key]).toFixed(2));
        return;
      }

      state.metrics[key] = clampNumber(state.metrics[key] + delta[key], 0, 100);
    });
  }

  function renderMetricList(container, rows) {
    container.innerHTML = "";

    rows.forEach(function (row) {
      var wrapper = document.createElement("div");
      var term = document.createElement("dt");
      var description = document.createElement("dd");

      term.textContent = row.label;
      description.textContent = row.value;
      wrapper.appendChild(term);
      wrapper.appendChild(description);
      container.appendChild(wrapper);
    });
  }

  function renderDecisionLog() {
    var items = buildDecisionLog();

    elements.decisionLog.innerHTML = "";

    if (!items.length) {
      var emptyItem = document.createElement("li");
      emptyItem.textContent = "No prior decisions yet. Your first choice will set the strategic direction.";
      elements.decisionLog.appendChild(emptyItem);
      return;
    }

    items.forEach(function (item) {
      var listItem = document.createElement("li");
      listItem.textContent = item;
      elements.decisionLog.appendChild(listItem);
    });
  }

  function buildChoiceCard(option, index, clickHandler) {
    var button = document.createElement("button");
    var impactsMarkup = option.impacts
      .map(function (impact) {
        return "<li>" + impact + "</li>";
      })
      .join("");

    button.type = "button";
    button.className = "choice-card";
    button.setAttribute("role", "listitem");
    button.innerHTML =
      '<span class="choice-card__tag">Option ' +
      String.fromCharCode(65 + index) +
      "</span>" +
      "<h3>" +
      option.title +
      "</h3>" +
      "<p>" +
      option.detail +
      "</p>" +
      "<dl><dt>Likely Impact</dt><dd><ul>" +
      impactsMarkup +
      "</ul></dd></dl>";
    button.addEventListener("click", clickHandler);
    return button;
  }

  function renderDecisionStage() {
    var stageId = getCurrentStageId();
    var definition = getStageDefinition(stageId);

    elements.decisionStepLabel.textContent =
      "Decision Round " + (state.currentStageIndex + 1) + " of " + stageSequence.length;
    elements.decisionTitle.textContent = definition.title;
    elements.decisionContext.textContent = definition.prompt;
    elements.decisionSupportNote.textContent = definition.note;
    renderMetricList(elements.decisionMetrics, getMetricDashboardRows(state.metrics));
    renderDecisionLog();

    elements.decisionGrid.innerHTML = "";
    definition.options.forEach(function (option, index) {
      var card = buildChoiceCard(option, index, function () {
        state.selectedChoices[stageId] = option.id;
        applyDelta(option.delta);
        state.currentStageIndex += 1;

        if (state.currentStageIndex >= stageSequence.length) {
          renderOutcome();
          showScreen("screen-outcome");
          return;
        }

        renderDecisionStage();
        showScreen("screen-decision");
      });

      elements.decisionGrid.appendChild(card);
    });
  }

  function renderOutcome() {
    var snapshot = getOutcomeSnapshot();
    var weakestArea = getWeakestArea(snapshot.metrics);

    state.outcomeId = snapshot.outcomeId;
    elements.outcomeTitle.textContent = snapshot.outcome.name;
    elements.outcomeSummary.textContent =
      "Shock encountered: " +
      snapshot.shockLabel +
      ". Volt completed seven strategic rounds and finished with a " +
      formatPercent(snapshot.derived.margin) +
      " operating margin projection.";
    elements.outcomeLesson.textContent = snapshot.outcome.lesson;
    elements.outcomeAnalysis.textContent = snapshot.outcome.analysis;
    elements.outcomeFlag.textContent =
      snapshot.outcome.flag + " Biggest remaining vulnerability: " + weakestArea.label + ".";

    renderMetricList(elements.outcomeMetrics, [
      { label: "Ending Cash", value: formatCurrencyMillions(snapshot.metrics.cash) },
      { label: "Ending Debt", value: formatCurrencyMillions(snapshot.metrics.debt) },
      { label: "Ending Equity", value: formatCurrencyMillions(snapshot.metrics.equity) },
      { label: "Debt-to-Equity Ratio", value: formatRatio(snapshot.derived.ratio) },
      { label: "Projected Operating Margin", value: formatPercent(snapshot.derived.margin) },
      { label: "ESG Readiness", value: Math.round(snapshot.metrics.esg) + "/100" },
      { label: "Client Trust", value: Math.round(snapshot.metrics.trust) + "/100" },
      { label: "Resilience Score", value: Math.round(snapshot.derived.resilience) + "/100" },
      { label: "Market Position", value: Math.round(snapshot.metrics.market) + "/100" },
      { label: "Concentration Risk", value: Math.round(snapshot.metrics.concentration) + "/100" },
      { label: "External Shock", value: snapshot.shockLabel },
      { label: "Estimated Enterprise Value", value: formatCurrencyMillions(snapshot.derived.companyValue) },
    ]);
  }

  function createRadioGroup(container, name, options, feedbackElement, correctValue) {
    container.innerHTML = "";

    options.forEach(function (option, index) {
      var label = document.createElement("label");
      var input = document.createElement("input");
      var span = document.createElement("span");

      label.className = "option-label";
      input.type = "radio";
      input.name = name;
      input.value = option.value;
      input.id = option.id + "-" + index;
      input.addEventListener("change", function () {
        feedbackElement.textContent = option.feedback;
        feedbackElement.className =
          "feedback " +
          (option.value === correctValue ? "feedback--success" : "feedback--warning");
      });

      span.textContent = option.label;
      label.appendChild(input);
      label.appendChild(span);
      container.appendChild(label);
    });
  }

  function getRandomInt(max) {
    var cryptoObject = window.crypto || window.msCrypto;
    var randomValues;
    var maxUint32 = 4294967296;
    var cutoff;

    if (max <= 0) {
      return 0;
    }

    if (cryptoObject && cryptoObject.getRandomValues) {
      randomValues = new Uint32Array(1);
      cutoff = Math.floor(maxUint32 / max) * max;

      do {
        cryptoObject.getRandomValues(randomValues);
      } while (randomValues[0] >= cutoff);

      return randomValues[0] % max;
    }

    return Math.floor(Math.random() * max);
  }

  function shuffleArray(items) {
    var copy = items.slice();
    var index;
    var swapIndex;
    var temp;

    for (index = copy.length - 1; index > 0; index -= 1) {
      swapIndex = getRandomInt(index + 1);
      temp = copy[index];
      copy[index] = copy[swapIndex];
      copy[swapIndex] = temp;
    }

    return copy;
  }

  function getShuffledOptions(key, options) {
    var storedOrder = state.debriefOptionOrder[key];
    var optionMap = {};
    var shuffled;

    options.forEach(function (option) {
      optionMap[option.value] = option;
    });

    if (storedOrder && storedOrder.length === options.length) {
      return storedOrder
        .map(function (value) {
          return optionMap[value];
        })
        .filter(function (option) {
          return !!option;
        });
    }

    shuffled = shuffleArray(options);
    state.debriefOptionOrder[key] = shuffled.map(function (option) {
      return option.value;
    });

    return shuffled;
  }

  function buildFinancialOptions(ratio) {
    var distractors = [
      clampNumber(ratio - 0.32, 0.1, 3.0),
      clampNumber(ratio + 0.41, 0.1, 3.0),
      clampNumber(ratio + (ratio > 1 ? -0.57 : 0.68), 0.1, 3.0),
    ]
      .map(function (value) {
        return Number(value.toFixed(2));
      })
      .filter(function (value, index, values) {
        return values.indexOf(value) === index && value !== Number(ratio.toFixed(2));
      });

    while (distractors.length < 3) {
      distractors.push(Number(clampNumber(ratio + (distractors.length + 1) * 0.27, 0.1, 3.0).toFixed(2)));
    }

    return [Number(ratio.toFixed(2))]
      .concat(distractors.slice(0, 3))
      .map(function (value, index) {
        return {
          id: "financial-" + index,
          value: value.toFixed(2),
          label: value.toFixed(2),
          feedback:
            value.toFixed(2) === ratio.toFixed(2)
              ? "Correct. This matches the ending debt-to-equity ratio shown in the outcome dashboard."
              : "Not quite. Revisit the ending debt and ending equity values in the dashboard and calculate the ratio again.",
        };
      });
  }

  function getWeakestArea(metrics) {
    var areas = [
      { value: metrics.esg, label: "ESG readiness" },
      { value: metrics.trust, label: "client trust" },
      { value: metrics.ops, label: "operational reliability" },
      { value: metrics.regulatory, label: "regulatory readiness" },
      { value: metrics.workforce, label: "workforce readiness" },
      { value: metrics.market, label: "market position" },
      { value: metrics.board, label: "board support" },
      { value: 100 - metrics.concentration, label: "concentration management" },
    ];

    return areas.sort(function (left, right) {
      return left.value - right.value;
    })[0];
  }

  function buildPriorityOptions(correctLabel) {
    var labels = [
      "ESG readiness",
      "client trust",
      "operational reliability",
      "regulatory readiness",
      "workforce readiness",
      "market position",
      "board support",
      "concentration management",
    ].filter(function (label) {
      return label !== correctLabel;
    });

    var distractors = shuffleArray(labels).slice(0, 3);

    return [correctLabel].concat(distractors).map(function (label, index) {
      return {
        id: "priority-" + index,
        value: label,
        label: label,
        feedback:
          label === correctLabel
            ? "Correct. That was the weakest strategic area in the final dashboard and the most urgent capability gap."
            : "Close, but not the biggest gap. Compare the final dashboard indicators and identify the weakest strategic area.",
      };
    });
  }

  function buildShockOptions(correctShockLabel) {
    var labels = Object.keys(simulation.shocks).map(function (shockId) {
      return getShockLabel(shockId);
    });

    var distractors = shuffleArray(
      labels.filter(function (label) {
        return label !== correctShockLabel;
      })
    ).slice(0, 3);

    return [correctShockLabel].concat(distractors).map(function (label, index) {
      return {
        id: "shock-" + index,
        value: label,
        label: label,
        feedback:
          label === correctShockLabel
            ? "Correct. That was the external shock that most directly tested your strategy in this run."
            : "Not quite. Use the outcome dashboard and decision log to identify the actual shock encountered in your simulation.",
      };
    });
  }

  function renderDebrief() {
    var snapshot = getOutcomeSnapshot();
    var weakestArea = getWeakestArea(snapshot.metrics);
    var financialOptions = getShuffledOptions(
      "financial",
      buildFinancialOptions(snapshot.derived.ratio)
    );
    var riskOptions = getShuffledOptions(
      "risk",
      buildShockOptions(snapshot.shockLabel)
    );
    var ethicsOptions = getShuffledOptions(
      "ethics",
      simulation.ethicsOptions
    );
    var priorityOptions = getShuffledOptions(
      "priority",
      buildPriorityOptions(weakestArea.label)
    );

    elements.financialQuestion.textContent =
      "Based on your ending debt and ending equity, what was Volt Logistics' debt-to-equity ratio?";
    elements.riskQuestion.textContent =
      "Which external shock most directly tested your strategy in this specific simulation run?";
    elements.priorityQuestion.textContent =
      "Which strategic area ended as Volt's biggest vulnerability and should receive the next round of executive attention?";

    createRadioGroup(
      elements.financialOptions,
      "financial",
      financialOptions,
      elements.financialFeedback,
      snapshot.derived.ratio.toFixed(2)
    );
    createRadioGroup(
      elements.riskOptions,
      "risk",
      riskOptions,
      elements.riskFeedback,
      snapshot.shockLabel
    );
    createRadioGroup(
      elements.ethicsOptions,
      "ethics",
      ethicsOptions,
      elements.ethicsFeedback,
      "balanced"
    );
    createRadioGroup(
      elements.priorityOptions,
      "priority",
      priorityOptions,
      elements.priorityFeedback,
      weakestArea.label
    );

    elements.financialFeedback.textContent = "";
    elements.financialFeedback.className = "feedback";
    elements.riskFeedback.textContent = "";
    elements.riskFeedback.className = "feedback";
    elements.ethicsFeedback.textContent = "";
    elements.ethicsFeedback.className = "feedback";
    elements.priorityFeedback.textContent = "";
    elements.priorityFeedback.className = "feedback";
    elements.formError.textContent = "";
  }

  function getSelectedValue(name) {
    var selected = document.querySelector('input[name="' + name + '"]:checked');
    return selected ? selected.value : "";
  }

  function submitDebrief(event) {
    var snapshot = getOutcomeSnapshot();
    var weakestArea = getWeakestArea(snapshot.metrics);
    var financial = getSelectedValue("financial");
    var risk = getSelectedValue("risk");
    var ethics = getSelectedValue("ethics");
    var priority = getSelectedValue("priority");
    var score = 0;

    event.preventDefault();

    if (!financial || !risk || !ethics || !priority) {
      elements.formError.textContent =
        "Please answer all four debrief questions before submitting.";
      return;
    }

    elements.formError.textContent = "";

    if (financial === snapshot.derived.ratio.toFixed(2)) {
      score += 25;
    }

    if (risk === snapshot.shockLabel) {
      score += 25;
    }

    if (ethics === "balanced") {
      score += 25;
    }

    if (priority === weakestArea.label) {
      score += 25;
    }

    state.debriefSubmitted = true;
    updateScorm();

    if (window.ScormDriver) {
      window.ScormDriver.complete(score);
    }

    elements.completionOutcomeName.textContent = snapshot.outcome.name;
    elements.completionSummary.textContent =
      snapshot.outcome.lesson + " Shock encountered: " + snapshot.shockLabel + ".";
    elements.completionScore.textContent =
      "Debrief score: " +
      score +
      "% | Completion status recorded for LMS tracking.";

    showScreen("screen-complete");
  }

  function restoreState() {
    var rawState = window.ScormDriver ? window.ScormDriver.getValue("cmi.suspend_data") : "";
    var restored = null;

    if (rawState) {
      try {
        restored = JSON.parse(rawState);
      } catch (error) {
        restored = null;
      }
    }

    if (!restored || restored.debriefSubmitted) {
      resetScenarioState();
      showScreen("screen-intro");
      return;
    }

    state.currentScreen = restored.currentScreen || "screen-intro";
    state.currentStageIndex = restored.currentStageIndex || 0;
    state.selectedChoices = restored.selectedChoices || {};
    state.metrics = restored.metrics || cloneMetrics(simulation.initialMetrics);
    state.shockId = restored.shockId || null;
    state.outcomeId = restored.outcomeId || null;
    state.debriefSubmitted = !!restored.debriefSubmitted;
    state.debriefOptionOrder =
      restored.debriefOptionOrder || createEmptyDebriefOptionOrder();

    if (state.currentScreen === "screen-decision") {
      renderDecisionStage();
      showScreen("screen-decision");
      return;
    }

    if (state.currentScreen === "screen-outcome") {
      renderOutcome();
      showScreen("screen-outcome");
      return;
    }

    if (state.currentScreen === "screen-debrief") {
      renderOutcome();
      renderDebrief();
      showScreen("screen-debrief");
      return;
    }

    showScreen("screen-intro");
  }

  function init() {
    if (window.ScormDriver) {
      window.ScormDriver.init();
    }

    elements.startButton.addEventListener("click", function () {
      resetScenarioState();
      renderDecisionStage();
      showScreen("screen-decision");
    });

    elements.toDebriefButton.addEventListener("click", function () {
      renderDebrief();
      showScreen("screen-debrief");
    });

    elements.restartButton.addEventListener("click", function () {
      resetScenarioState();
      showScreen("screen-intro");
    });

    elements.debriefForm.addEventListener("submit", submitDebrief);

    restoreState();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
