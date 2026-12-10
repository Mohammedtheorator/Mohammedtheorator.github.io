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
      ["2", "0-to-1 AI and ML products shipped, generating trading signals", "portfolio-risk-platform"],
      ["v1 to v2", "solo founder of bookdt, from web app to native iPhone app", "bookdt"],
    ],
    order: ["bookdt", "portfolio-risk-platform", "events-workflow-discovery", "automated-investing-research", "safarsalah"],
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
    order: ["events-workflow-discovery", "portfolio-risk-platform", "bookdt", "automated-investing-research", "safarsalah"],
  },
  {
    slug: "customer-success",
    label: "Customer Success and Account Management",
    short: "Customer success",
    headline: "I keep customers by solving the problem behind the request.",
    intro:
      "Discovery calls every day, adoption across ten firms, and a habit of turning repeated customer pain into fixes the product team will actually build.",
    proof: [
      ["10", "subsidiary firms adopted the risk platform", "portfolio-risk-platform"],
      ["Shipped", "a recurring customer need, turned into a new Events UI", "events-workflow-discovery"],
      ["Beta", "runs bookdt's tester program and turns feedback into releases", "bookdt"],
    ],
    order: ["events-workflow-discovery", "portfolio-risk-platform", "bookdt", "safarsalah", "automated-investing-research"],
  },
  {
    slug: "operations",
    label: "Operations",
    short: "Operations",
    headline: "I turn repeated, manual work into systems that run on their own.",
    intro:
      "Engineer by training. I write the rules down first, then automate inside them: research pipelines, release checks, and access controls.",
    proof: [
      ["4", "scheduled research tasks run weekly inside a written framework", "automated-investing-research"],
      ["117", "automated database security tests run on every bookdt change", "bookdt"],
      ["75%", "less time from risk flagged to risk handled", "portfolio-risk-platform"],
    ],
    order: ["automated-investing-research", "bookdt", "portfolio-risk-platform", "events-workflow-discovery", "safarsalah"],
  },
];
