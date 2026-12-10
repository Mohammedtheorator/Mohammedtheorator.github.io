// One version of the home page per role track. Same facts, different order and emphasis.
export const tracks = [
  {
    slug: "product",
    label: "Product Manager",
    short: "Product",
    headline: "I find the customer's pain early, then ship the fix.",
    intro:
      "Six years as product owner of a 0-to-1 risk platform at a $354B asset manager, three years in enterprise sales, and a mechanical engineering degree. I bring what I learned on sales calls into the roadmap.",
    proof: [
      ["75%", "faster risk mitigation across ten subsidiary firms", "portfolio-risk-platform"],
      ["$250M", "potential liquidity event averted with role-based risk views", "portfolio-risk-platform"],
      ["v1 to v2", "solo founder of bookdt, from web app to native iPhone app", "bookdt"],
    ],
    order: ["liquidity-monitor", "portfolio-risk-platform", "bookdt", "events-workflow-discovery", "salesnavai", "automated-investing-research", "intern-automations", "onboarding-retention", "safarsalah"],
  },
  {
    slug: "sales",
    label: "Account Executive",
    short: "Sales",
    headline: "An enterprise seller who has built the software from the other side.",
    intro:
      "Three years in enterprise sales, SDR to AE, after six years building software with engineers at a $354B asset manager. I run discovery like a product owner: find the pain, size it with data, and build the case a buyer can take upstairs.",
    proof: [
      ["Shipped", "a customer need from discovery calls, backed by a spend-data business case", "events-workflow-discovery"],
      ["10", "subsidiary firms brought onto one platform, with executive buy-in", "portfolio-risk-platform"],
      ["6 yrs", "building software with engineers before sales, so I speak both the buyer's and the builder's language", "portfolio-risk-platform"],
    ],
    order: ["events-workflow-discovery", "onboarding-retention", "salesnavai", "portfolio-risk-platform", "liquidity-monitor", "bookdt", "automated-investing-research", "intern-automations", "safarsalah"],
  },
  {
    slug: "customer-success",
    label: "Customer Success and Account Management",
    short: "Customer success",
    headline: "I keep customers by solving the problem behind the request.",
    intro:
      "I set up, integrated, and trained every account I sold, and none of those customers churned. I also rolled a risk platform out to ten firms, and I turn repeated customer pain into fixes the product team will build.",
    proof: [
      ["0", "churned customers among the companies I sold to", "onboarding-retention"],
      ["~20", "accounts grown toward $150K+ in annual spend before handoff", "onboarding-retention"],
      ["10", "affiliate firms onboarded onto a risk platform I owned", "portfolio-risk-platform"],
    ],
    order: ["onboarding-retention", "events-workflow-discovery", "portfolio-risk-platform", "liquidity-monitor", "bookdt", "salesnavai", "safarsalah", "intern-automations", "automated-investing-research"],
  },
  {
    slug: "operations",
    label: "Operations",
    short: "Operations",
    headline: "I turn repeated, manual work into systems that run on their own.",
    intro:
      "Engineer by training. I find the manual work people accept as part of the job, write the rules down, then automate inside them: reporting, prospecting, research pipelines, and release checks.",
    proof: [
      ["253", "sellers adopted prospecting workflows I designed, 67% more efficient", "salesnavai"],
      ["5 min", "for a quarterly report that took a full day, after my first automation", "intern-automations"],
      ["117", "automated database security tests run on every bookdt change", "bookdt"],
    ],
    order: ["intern-automations", "salesnavai", "automated-investing-research", "bookdt", "portfolio-risk-platform", "liquidity-monitor", "onboarding-retention", "events-workflow-discovery", "safarsalah"],
  },
];
