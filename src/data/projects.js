// Case study content. Every claim here comes from Mohammed's own resume, notes, or project records.
// Do not add numbers or outcomes that are not in a source.
export const projects = [
  {
    slug: "bookdt",
    title: "bookdt",
    tag: "Consumer app, 0 to 1",
    summary:
      "A social calendar where friends find time they are all free and book a plan, because group scheduling tools are built for work meetings, not friendships.",
    liveUrl: "https://bookdt.app",
    liveLabel: "bookdt.app",
    facts: [
      ["Role", "Solo founder: product, design, engineering"],
      ["Platforms", "Web app (v1), native iPhone app (v2)"],
      ["Stack", "React and Deno on Base44 (v1); Expo and Supabase (v2)"],
      ["Status", "iPhone beta on TestFlight"],
    ],
    sections: {
      context:
        "Friends in their twenties and thirties have scattered schedules. Booking one hangout takes a dozen texts, and it still falls through.",
      problem:
        "The real competitor is the group chat. Scheduling tools like polls and booking links are built for work and feel wrong between friends.",
      built:
        "Version 1 is a web app with Google Calendar sign-in (verified by Google), mutual free-time matching across friends' calendars, time zone handling, a friend graph, messaging, notifications, and onboarding. Version 2 is a native iPhone app rebuilt on Expo and Supabase, with Google sign-in, one-to-one chat, plan cards inside chats, group plans for up to ten people, and report and block tools.",
      decisions: [
        "Matched free slots automatically instead of poll-style voting, because the poll is the friction.",
        "Shared availability only, never calendar contents, so connecting a calendar is a low-trust step.",
        "Locked down data access on every table, and backed the v2 database rules with 117 automated tests that run on every change.",
        "Rebuilt as a native app instead of stretching the web app, because plans happen on phones.",
      ],
      outcome:
        "Google OAuth verification approved. Organic signups came from TikTok content. The v2 iPhone app is in TestFlight beta with real bookings tested end to end.",
      next: "Open the public beta from bookdt.app, then launch on the App Store with a localized listing for each market.",
    },
  },
  {
    slug: "portfolio-risk-platform",
    title: "Portfolio Risk Platform",
    tag: "Fintech",
    summary:
      "A proprietary risk analysis platform that cut risk mitigation latency by 75% across ten subsidiary firms at a global asset management company.",
    liveUrl: null,
    facts: [
      ["Role", "Product owner (Investment Strategy and Risk Management Associate Analyst)"],
      ["Team", "Three engineers"],
      ["Where", "$354B asset manager"],
      ["Status", "Shipped; rolled out to ten affiliate firms"],
    ],
    sections: {
      context:
        "Risk teams and portfolio managers worked from different views of the same portfolios, and mitigating a flagged risk was slow and manual.",
      problem: "The delay between a risk surfacing and anyone acting on it was long enough to matter.",
      built:
        "Led a three-engineer team to build and launch a proprietary portfolio risk analysis platform. Owned the roadmap, sprint capacity, and executive stakeholder communication, and prototyped features in Python before handing them to engineering. Also shipped two 0-to-1 AI and ML products that used NLP and sentiment analysis to generate recurring trading signals.",
      decisions: [
        "Risk teams wanted full transparency into performance and portfolio managers did not. Instead of picking a side, shipped role-based views that gave each group the visibility it needed.",
        "Prototyped in Python first. It slowed the start and saved rework later.",
      ],
      outcome:
        "75% reduction in risk mitigation latency. The role-based views helped avert a potential $250M liquidity event, which earned the mandate to roll the platform out to ten affiliate firms.",
      next: "Shipped and scaled.",
    },
  },
  {
    slug: "liquidity-monitor",
    title: "Liquidity Monitor",
    tag: "Fintech, a launch that failed first",
    summary:
      "A liquidity monitor that nobody used after launch. Resetting the goal, and getting leadership to mandate a threshold band, turned it into the tool that got the credit when a liquidity event was avoided.",
    liveUrl: null,
    facts: [
      ["Role", "Product owner"],
      ["Where", "$354B asset manager"],
      ["Users", "Risk team, then portfolio teams"],
      ["Status", "Adopted across the parent firm's network"],
    ],
    sections: {
      context:
        "Portfolio teams need enough cash on hand to cover error trades and other shocks without using firm funds. I built a liquidity monitor to help them hold it.",
      problem:
        "I designed the first version around the risk team's metrics, launched it to them, then opened it to portfolio teams with one goal: higher cash reserves per team. After launch, reserves did not move, and usage never grew past my own team.",
      built:
        "I went back to the portfolio teams to learn which metrics mattered to them. There were too many to serve one by one, so I reset the goal and worked backward. I asked each team for its liquidity threshold. Most had none, and several believed a threshold would hurt performance. I showed them how much of their emergency funds had gone to error trades the firm had to cover, then took the findings to the Chief Risk Officer and the CIOs, who mandated a threshold band. I rebuilt the monitor around it.",
      decisions: [
        "Stopped serving each team's metrics one by one and reset the goal to a single outcome every team could share.",
        "Used each team's own data on error trades to make the case, instead of arguing from the risk team's view.",
        "Took the decision to leadership, so the threshold became a firm-wide rule and not a suggestion.",
      ],
      outcome:
        "Later, a liquidity event that hit other firms in the parent network was avoided here. The monitor got the credit and was adopted across the network.",
      next: "The lesson I carry: measure the outcome (each team can cover its own errors), not the activity (error trades fell only slightly).",
    },
  },
  {
    slug: "events-workflow-discovery",
    title: "Events Workflow Discovery",
    tag: "B2B SaaS",
    summary:
      "Turned a need that kept coming up on customer calls into a shipped Events UI, now roadmapped as a standalone product at a business travel software company.",
    liveUrl: null,
    facts: [
      ["Role", "Discovery, data, and business case"],
      ["Where", "Business travel software company"],
      ["Status", "Shipped; roadmapped as a standalone product"],
    ],
    sections: {
      context:
        "On daily customer discovery calls, the same unmet need kept surfacing around booking and managing events.",
      problem: "The gap was invisible internally because no one had connected the anecdotes to spend data.",
      built:
        "Pulled spend trend data from top accounts, wrote a white paper that made the internal business case, and drove it into an internal hackathon build.",
      decisions: [
        "Built the quantitative case instead of escalating anecdotes. It took longer and made the decision easy for the product team.",
      ],
      outcome: "A new Events UI shipped, and it is now roadmapped as a standalone product.",
      next: "This is the loop I want to run in every role: discovery signal, then data, then business case, then a shipped feature.",
    },
  },
  {
    slug: "onboarding-retention",
    title: "Onboarding to Expansion",
    tag: "Customer success",
    summary:
      "Owning the full cycle after the close: setup, integrations, and training for every account, with a handoff method that kept customers. None of the companies I sold to churned.",
    liveUrl: null,
    facts: [
      ["Role", "Full-cycle seller, through onboarding"],
      ["Where", "Business travel and expense software company"],
      ["Accounts", "About 20 grown toward $150K+ in annual spend"],
      ["Churn", "None among the companies I sold to"],
    ],
    sections: {
      context:
        "I sold travel and expense software to companies with up to 1,000 employees and ran the full cycle myself, including the work after the contract was signed.",
      built:
        "I provisioned customer accounts and built their workflows, integrations (SSO, HRIS, expense platforms, reward programs), and permissions. I onboarded and trained users and admins, from CFOs and heads of HR to logistics and travel managers, and solved their problems before handing accounts to account management. After the close, I sold expansion products.",
      decisions: [
        "Tie every deal to a real problem that the key stakeholders agree on. Let them air their grievances first, then position the product as both the solution and the prevention.",
        "Document the full cycle for the handoff, including stakeholder personalities, icebreakers, and preferred contact methods.",
        "Introduce the account manager in person, and stay available when problems come up.",
      ],
      outcome:
        "About 20 customers grown toward $150K+ in annual spend before handoff, and no churn among the companies I sold to.",
    },
  },
  {
    slug: "salesnavai",
    title: "SalesNavAI",
    tag: "Operations, sales enablement",
    summary:
      "Prospecting workflows that 253 sellers around the world adopted, for a 67% increase in prospecting efficiency.",
    liveUrl: null,
    facts: [
      ["Role", "Designer of the workflows"],
      ["Where", "Business travel and expense software company"],
      ["Adopted by", "253 sellers worldwide"],
      ["Result", "67% increase in prospecting efficiency"],
    ],
    sections: {
      built: "I designed SalesNavAI, a set of prospecting workflows for the sales team, and drove adoption across the company's sellers around the world.",
      outcome: "253 sellers adopted the workflows, for a 67% increase in prospecting efficiency.",
    },
  },
  {
    slug: "intern-automations",
    title: "Four Department Automations",
    tag: "Operations, automation",
    summary:
      "As an intern, I cut a full day of quarterly reporting to five minutes, then pitched HR on a year-long rotation and automated a manual process in four departments.",
    liveUrl: null,
    facts: [
      ["Role", "Quant intern, then year-long rotation"],
      ["Where", "$354B asset manager"],
      ["Built with", "Excel VBA"],
      ["Result", "1 day to 5 minutes; a summer of work to 2 hours"],
    ],
    sections: {
      context:
        "In 2015 I was a quant intern. My first build was an Excel VBA process that cut quarterly reporting from one day to five minutes.",
      problem:
        "On breaks I asked department heads how their teams worked. Each department had manual work that people saw as part of the job.",
      built: [
        "Risk: weekly portfolio reports and drift analysis.",
        "Accounting: inventory tracking, which cut a summer of manual work to two hours.",
        "Communications: bio management.",
        "Quant Research: a tool for the research team.",
      ],
      decisions: [
        "Pitched HR to turn the internship into a year-long rotation, with each department's problem as my scope. HR said yes.",
        "Won over the people who resisted. The head of finance pushed back most, and came around after the finance manager explained that interns learned little from manual inventory tracking.",
      ],
      outcome: "Four automations live across Risk, Accounting, Communications, and Quant Research, and an internship turned into a role.",
    },
  },
  {
    slug: "automated-investing-research",
    title: "Automated Investing Research System",
    tag: "AI systems",
    summary:
      "A research system that keeps investment judgment separate from execution, with automated weekly analysis against a curated watchlist.",
    liveUrl: null,
    facts: [
      ["Role", "Designer and builder"],
      ["Built with", "Claude scheduled tasks"],
      ["Status", "Running weekly"],
    ],
    sections: {
      context: "Personal investing research was ad hoc and inconsistent.",
      problem: "Good analysis depends on applying the same rules every time, which people do badly and tools do well.",
      built:
        "A system with two layers. The decision layer holds an explicit philosophy, exclusion rules, and a valuation framework. The execution layer is four scheduled research tasks that run weekly against a watchlist.",
      decisions: [
        "Wrote the judgment rules down first, so the automation had something to operate inside.",
        "Kept every task read-only research. Nothing in the system places a trade.",
      ],
      outcome: "A running weekly research cadence built on a documented framework.",
      next: "Add backtesting, so each rule is tested against past data before it guides a decision.",
    },
  },
  {
    slug: "safarsalah",
    title: "SafarSalah",
    tag: "Utility app",
    summary:
      "A travel companion with qibla direction, a fasting calendar, and trip management, for travelers who need location-aware tools for religious practice.",
    liveUrl: "https://safar-salah-guide.base44.app/",
    liveLabel: "safar-salah-guide.base44.app",
    facts: [
      ["Role", "Designer and builder"],
      ["Built with", "Base44"],
      ["Status", "Live"],
    ],
    sections: {
      context: "Religious practice on the road needs information that changes with location and date.",
      problem: "Travelers piece it together across several apps.",
      built: "A travel companion with qibla direction, a fasting calendar, trip management, accounts, and settings.",
      decisions: ["Kept the feature set narrow and location-aware instead of building a general reference app."],
      outcome: "Live and in use.",
      next: "Build more trip-aware features.",
    },
  },
];

// College engineering projects. Empty until Mohammed sends the details.
// Shape: { slug, title, course, summary, role, team, result, sections: {...} }
export const engineering = [];

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
