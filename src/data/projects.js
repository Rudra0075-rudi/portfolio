// Every project here maps to a public repo on github.com/Rudra0075-rudi.
// Numbers come from each repo's README, so update them there first.

const GH = "https://github.com/Rudra0075-rudi";

export const categories = {
  data: "Data & BI",
  automation: "Automation",
  research: "Research",
  web: "Web",
  networking: "Networking",
};

export const projects = [
  {
    slug: "courier-operations",
    title: "Courier Operations Analysis",
    category: "data",
    context: "Case study",
    featured: true,
    summary:
      "Six courier hubs, two weeks of deliveries. Where the holds come from, which hubs are short on agents, and what to do about it inside a BDT 70,000 budget.",
    figures: [
      { value: "25,595", label: "delivery attempts analysed" },
      { value: "72.55%", label: "capacity utilisation" },
      { value: "BDT 35.40", label: "cost per successful delivery" },
    ],
    brief:
      "An operations view of six hubs over 13–26 October 2026: delivery performance, why orders were being held, and whether each hub had enough agents for the forecast. It had to end in a staffing recommendation the Head of Operations could act on, within BDT 70,000.",
    work: [
      "Wrote the SQL to break attempts, successful deliveries (21,078), returns (1,475) and hold events (3,042) down by hub.",
      "Separated agent-side holds from other hold reasons, then traced what happened to held orders afterwards.",
      "Compared return rates for experienced agents with everyone else, and available agents with required agents per hub.",
      "Built the Tableau dashboard and an editable deck that sets out hiring, transfers and hold reduction as costed options, each with its risks.",
    ],
    caveats:
      "Historical totals and forecast staffing use different inputs, so the dashboard keeps them apart. The recommendation depends on the forecast week, the capacity assumptions and the salary and one-off costs, which are all written up in the report.",
    stack: ["SQL", "Tableau", "PowerPoint"],
    links: [
      {
        label: "Tableau dashboard",
        href: "https://public.tableau.com/app/profile/rudra.maitra.soham/viz/CourierOperationsAnalysis_3RudraJoytiMaitraSoham/CourierOperationsDashboard",
      },
      { label: "Repository", href: `${GH}/Courier_operations_Data_Analysis-` },
    ],
  },
  {
    slug: "healthcare-reconciliation",
    title: "Healthcare Encounter Reconciliation",
    category: "data",
    context: "Case study",
    featured: true,
    summary:
      "Finding the EHR encounters that never got a matching record, and giving the team a queue to follow them up from.",
    figures: [
      { value: "6,612", label: "valid encounters checked" },
      { value: "282", label: "unmatched encounters" },
      { value: "4.26%", label: "exception rate" },
    ],
    brief:
      "Measure how many EHR encounters have no matching record, explain why, and give the team a way to track the follow-up work.",
    work: [
      "Cleaned the encounter data down to 6,612 distinct valid encounters first, so the denominator was defensible before anything got counted.",
      "Matched records in MySQL on patient, service date and provider.",
      "Built a Retool app with reconciliation KPIs, provider and monthly views, and a searchable follow-up queue.",
      "Wrote up the matching rules, assumptions and findings in a report.",
    ],
    caveats:
      "An unmatched encounter is an exception to review. On its own it doesn't prove lost revenue or a missing claim. The dashboard is a Retool export rather than a hosted app, so it needs a MySQL resource set up to run.",
    stack: ["MySQL", "Retool"],
    links: [{ label: "Repository", href: `${GH}/SQL-and-Retool-healthcare-reconciliation-project` }],
  },
  {
    slug: "ai-content-studio",
    title: "AI Content Studio",
    category: "automation",
    context: "Independent",
    featured: true,
    summary:
      "Send an idea or a link to a Telegram bot and get drafts back for LinkedIn, X and Telegram, tracked in a sheet and scheduled for delivery.",
    figures: [
      { value: "74", label: "n8n nodes" },
      { value: "3", label: "platforms drafted for" },
      { value: "15 min", label: "scheduler interval" },
    ],
    brief:
      "Posting one idea to several platforms means rewriting it for each and remembering to send it. The aim was a single place to drop an idea, with drafting, tracking and scheduling handled from there.",
    work: [
      "Built it in n8n, with Telegram for input and commands, Gemini for drafting and adapting per platform, and Google Sheets holding the state.",
      "Put JSON parsing and length checks between generation and storage, so malformed or over-length drafts never get saved.",
      "Added a 15-minute scheduler that publishes to Telegram and sends ready-to-paste drafts for LinkedIn and X.",
      "Added a weekly digest that summarises the engagement numbers recorded in the sheet.",
    ],
    caveats:
      "LinkedIn and X get ready-to-paste drafts rather than direct posts. The export ships inactive; credentials, sheet IDs and timezone settings need checking before the triggers are switched on.",
    stack: ["n8n", "Gemini", "Telegram Bot API", "Google Sheets"],
    links: [{ label: "Repository", href: `${GH}/Ai_content_studio_automation_n8n` }],
  },
  {
    slug: "customer-behaviour",
    title: "Customer Shopping Behaviour",
    category: "data",
    context: "Independent",
    featured: true,
    summary:
      "3,900 purchase records. Which segments and categories bring in the revenue, and how discounts, subscriptions and ratings line up with buying behaviour.",
    figures: [
      { value: "3,900", label: "purchase records" },
      { value: "18", label: "source fields" },
    ],
    brief:
      "An end-to-end run through a retail dataset: prepare it in Python, answer the business questions in SQL, and hand over the results as a dashboard someone could explore without me.",
    work: [
      "Cleaned the data in Pandas: filled missing review ratings with category medians, standardised column names, built age groups and mapped purchase frequency to days.",
      "Checked whether the discount and promo-code fields duplicated each other before dropping one of them.",
      "Loaded the result into MySQL and answered the revenue and segment questions in SQL.",
      "Built a Power BI report and a short presentation of the findings.",
    ],
    caveats:
      "These are descriptive patterns in one dataset. They don't show that discounts or subscriptions cause people to spend more, and the write-up says so.",
    stack: ["Python", "Pandas", "MySQL", "Power BI"],
    links: [{ label: "Repository", href: `${GH}/Customer_Behavior_Data_analysis` }],
  },
  {
    slug: "coda-gat",
    title: "CoDA-GAT: graph attention vs. tabular models for liver fibrosis",
    shortTitle: "CoDA-GAT thesis",
    category: "research",
    context: "Thesis, team of five",
    summary:
      "My undergraduate thesis. We tested whether a gene-interaction graph helps detect significant liver fibrosis in patient cohorts the model has never seen. It didn't, and a gradient-boosted baseline did better.",
    figures: [
      { value: "0.842", label: "AUROC, best tabular baseline" },
      { value: "0.822", label: "AUROC, CoDA-GAT" },
      { value: "8", label: "held-out patient cohorts" },
    ],
    brief:
      "Graph neural networks are often assumed to help with gene-expression data because genes interact. We wanted to know whether that holds up when the test data comes from a different study than the training data, which is the situation a real clinic would be in.",
    work: [
      "Built a multi-task graph attention network over a 72-gene STRING graph (321 edges), with a cohort adversary for batch invariance and conformal prediction for per-sample uncertainty.",
      "Evaluated it with leave-one-dataset-out cross-validation across 8 public GEO cohorts (1,064 samples), against fourteen tabular models.",
      "Ran graph controls (empty, feature-permuted, random and learned graphs) to check whether the STRING structure was doing any work.",
      "Published every script, saved run and analysis output, including the results that went against us, and deposited the dataset on Zenodo.",
    ],
    caveats:
      "The empty and permuted graphs tied or narrowly beat the real one. The only place the graph might matter is robustness when genes are masked, and even there it depends on the metric. This is research code, not a diagnostic tool.",
    stack: ["Python", "PyTorch Geometric", "scikit-learn", "CatBoost"],
    links: [
      { label: "Repository", href: `${GH}/CoDA-GAT` },
      { label: "Dataset on Zenodo", href: "https://doi.org/10.5281/zenodo.24470811" },
      { label: "Earlier experiments", href: `${GH}/DA_GAT_Project` },
    ],
  },
  {
    slug: "legal-research-assistant",
    title: "AI Legal Research Assistant",
    category: "automation",
    context: "Independent",
    summary:
      "Ask a legal question and pick a country. An n8n workflow searches official sources, scrapes the relevant pages and returns a structured answer.",
    figures: [],
    brief:
      "Legal information is public but spread across government sites that are hard to search. The question was how far a small workflow could get at pulling the relevant passages together, with their sources.",
    work: [
      "Built the backend in n8n: a webhook takes the question and country, an OpenAI model researches it, and Firecrawl fetches the page content.",
      "Extracted the relevant passages and shaped the response for the front end.",
      "Put a simple web interface on it with Lovable.",
    ],
    caveats:
      "A research prototype, not legal advice. A cited source doesn't make an answer correct or current, so jurisdiction and dates still need checking.",
    stack: ["n8n", "OpenAI", "Firecrawl", "Lovable"],
    links: [
      { label: "Live demo", href: "https://blue-law-send.lovable.app/" },
      { label: "Repository", href: `${GH}/legal_help_automation` },
    ],
  },
  {
    slug: "telegram-assistant",
    title: "Telegram AI Assistant",
    category: "automation",
    context: "Independent",
    summary:
      "A Telegram bot that takes text or voice notes, remembers the conversation, and can create or look up Google Calendar events.",
    figures: [],
    brief:
      "A personal assistant that lives in Telegram: message it like a person, by text or voice, and let it handle the calendar.",
    work: [
      "Main workflow: Telegram trigger, an AI agent with conversation memory, and audio analysis for voice messages.",
      "Split calendar handling into its own sub-workflow that the agent calls as a tool.",
    ],
    caveats:
      "Calendar actions create real events, so it's worth running it against a private bot and a test calendar before connecting a real one. These are learning workflows and need setting up again on each n8n instance.",
    stack: ["n8n", "Telegram Bot API", "OpenAI", "Gemini", "Google Calendar"],
    links: [{ label: "Repository", href: `${GH}/Automation-Projects` }],
  },
  {
    slug: "logistics-network",
    title: "E-commerce Logistics Network",
    category: "networking",
    context: "Coursework, CSE421",
    summary:
      "A Packet Tracer network connecting six sites of a logistics company, with VLSM addressing from a /16 and tested failover routes.",
    figures: [
      { value: "6", label: "sites" },
      { value: "/16", label: "base network, split with VLSM" },
    ],
    brief:
      "Design a network for an e-commerce logistics company with an operations hub, warehouse, dispatch unit, customer support, data processing and a regional pickup point.",
    work: [
      "Planned IPv4 addressing with VLSM from a /16 base across all six sites.",
      "Used different DHCP setups per site: router-based at the warehouse and dispatch unit, a dedicated server at customer support, static addressing elsewhere.",
      "Configured DNS, email and web services.",
      "Combined RIPv2 with next-hop, exit-interface, recursive, floating and default static routes, and tested the warehouse-to-support floating failover.",
    ],
    caveats: "An academic simulation. Failover covers the configured scenarios only.",
    stack: ["Cisco Packet Tracer", "VLSM", "RIPv2", "Static routing"],
    links: [{ label: "Repository", href: `${GH}/cse421_networking_project` }],
  },
  {
    slug: "fix-your-home",
    title: "Fix Your Home",
    category: "web",
    context: "Team project",
    summary:
      "A home-services marketplace with separate flows for customers, workers and admins.",
    figures: [],
    brief:
      "Homeowners need a tradesperson, tradespeople need work, and someone needs to keep an eye on both. We built the platform in between.",
    work: [
      "Laravel 12 backend: registration and login with Sanctum, job requests, worker applications, job-status updates and worker discovery.",
      "React and TypeScript interface on Vite and Tailwind.",
      "A separate prototype with versioned /v1 API routes for users, workers, services, job requests and admin statistics.",
    ],
    caveats:
      "A team project: the main repo is a fork of the team's repository and credit is shared. The prototype's /v1 routes don't have auth middleware yet, so it isn't ready for real customer data.",
    stack: ["Laravel", "PHP", "React", "TypeScript", "Tailwind"],
    links: [
      { label: "Repository", href: `${GH}/Fix_Your_Home` },
      { label: "API prototype", href: `${GH}/fix_home` },
    ],
  },
  {
    slug: "client-portfolio-blog",
    title: "Portfolio & Blog for a client",
    category: "web",
    context: "Client work",
    summary:
      "A portfolio and blogging site with an admin side for adding projects, research, testimonials and posts with images.",
    figures: [],
    brief:
      "A site the owner can keep up to date from an admin side, without touching the code.",
    work: [
      "Express and MongoDB backend with Mongoose models for projects, research, recent work and testimonials.",
      "Image uploads through Multer, with Cloudinary support.",
      "Responsive front end in plain HTML, CSS and JavaScript.",
    ],
    caveats:
      "Admin actions are gated by a shared secret header. Auth and CORS need tightening before a wider deployment.",
    stack: ["Node.js", "Express", "MongoDB", "Cloudinary"],
    links: [{ label: "Repository", href: `${GH}/Arnob-portfolio` }],
  },
  {
    slug: "micro-travel-planner",
    title: "Micro Travel Planner",
    category: "web",
    context: "Coursework",
    summary: "A small trip planner: sign up, create and manage trips, and upload photos to them.",
    figures: [],
    brief: "A course project to build a complete web app with accounts, data storage and file uploads.",
    work: [
      "Express 5 server with MongoDB and Mongoose models for users, trips and photos.",
      "Passwords hashed with bcrypt, photo uploads handled by Multer.",
      "Front end in plain HTML, CSS and JavaScript.",
    ],
    caveats:
      "Login returns the user but doesn't issue a session or token yet. Proper authentication is the next step.",
    stack: ["Node.js", "Express", "MongoDB", "bcrypt"],
    links: [{ label: "Repository", href: `${GH}/470pro` }],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
