export type ProjectCategory = "ai" | "web";
export type ProjectCover = "platform" | "tender" | "slack" | "screenly" | "twiggy";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  summary: string;
  tech: string[];
  githubUrl?: string;
  demoUrl: string;
  image: string;
  cover: ProjectCover;
  caseStudy?: {
    problem: string;
    built: string;
    how: string[];
    hardParts?: string;
    results: string;
  };
  details?: { problem: string; built: string; how: string; results: string };
};

export const projects: Project[] = [
  {
    slug: "app-hosting-platform",
    title: "Agent and App Hosting Platform",
    category: "web",
    tag: "Cloud platform · Professional work",
    summary:
      "One control centre where companies run their AI agents, connect business tools and host apps. I built its app hosting on AWS, managed databases, OAuth 2.0 connectors, and sign-in and permission features. Team product.",
    tech: ["TypeScript", "AWS (ECS, RDS, KMS)", "PostgreSQL", "OAuth 2.0", "MCP", "Keycloak"],
    demoUrl: "",
    image: "",
    cover: "platform",
    caseStudy: {
      problem:
        "Teams building with AI agents end up with apps, databases, logins and business tools spread across many services. Each new app needs its own deployment setup, and each connected tool is another shared key to protect.",
      built:
        "My part of a team product: the app-hosting engine, managed databases, OAuth 2.0 connectors, and authentication and role-based permission features on the team's single sign-on.",
      how: [
        "Deploy — take a GitHub repo, then build and run up to 5 containers per app on AWS ECS, similar to Heroku.",
        "Release safely — move traffic only after health checks pass, so a failed release leaves the live app running.",
        "Store — give each app a managed PostgreSQL database on RDS, with point-in-time restore across the last 7 days.",
        "Connect — let AI agents use customers' MCP servers and web APIs through OAuth 2.0, including a Zoho CRM connector with 11 agent tools.",
        "Control access — organisation invites, workspace switching, device sessions and per-role permissions on Keycloak.",
      ],
      hardParts:
        "Agents need access to business tools without anyone sharing a key. Tokens are encrypted with AWS KMS and renew themselves, so a connection keeps working without exposing a secret.",
      results:
        "A team can go from a GitHub repo to a running app with its own database, sign-in and connected tools in one place. Built with a team and running in its development environment.",
    },
  },
  {
    slug: "tender-agent",
    title: "Tender Copilot",
    category: "ai",
    tag: "AI agent · Professional work",
    summary:
      "An AI agent that writes its own web scrapers. Give it a URL and it explores the site, then writes, tests and fixes the scraper, in as little as 4 minutes. Used by QA across 280+ government tender sites.",
    tech: ["TypeScript", "LLM agents", "MCP tools", "browser automation"],
    demoUrl: "",
    image: "",
    cover: "tender",
    caseStudy: {
      problem:
        "A tender-aggregation platform tracks hundreds of government and bank tender sites. Each needed a hand-written scraper, and sites change often.",
      built:
        "An AI agent that turns a URL into a working scraper. It surveys the site, finds the tender list, chooses the fields (title, deadline, value, documents), writes a scraping recipe, runs it on the real scraping engine and repairs it from structured errors. Admins approve with one click.",
      how: [
        "Explore — survey the website and locate the tender list, detail pages and documents.",
        "Write — choose the fields and produce a scraping recipe for the existing engine.",
        "Test and repair — run the recipe on the real scraping engine. A strict validation gate rejects any scraper that misses data and returns structured errors for the agent to fix.",
        "Approve — hand the working recipe to an admin for one-click approval.",
      ],
      hardParts:
        "Pagination, detail pages, document downloads, pop-ups and many date formats all needed handling without site-specific code. Image CAPTCHAs use an AI solver with a human fallback. Every job has a 2-hour budget.",
      results:
        "Used by QA across 280+ government tender sites, with a new scraper ready in as little as 4 minutes. The agent produced working recipes for the majority of sites without human help.",
    },
  },
  {
    slug: "slack-hr-agent",
    title: "Slack HR Agent",
    category: "ai",
    tag: "AI agent · Professional work",
    summary:
      "Onboarding and offboarding from one Slack message. It creates the company email, sends the Slack invite and shares the joining details. When someone leaves, it removes their access.",
    tech: ["LLM agent", "Slack API", "Google Workspace"],
    demoUrl: "",
    image: "",
    cover: "slack",
    caseStudy: {
      problem:
        "A new joiner needs a company email, a Slack invite and onboarding details. When someone leaves, their access needs to be revoked. These steps span Slack, email and Google Workspace.",
      built:
        "An HR agent that works from a Slack mention. HR tags the agent with a new joiner; it creates their company email, sends the Slack invite and emails the onboarding details. For leavers, it revokes all access.",
      how: [
        "Start in Slack — HR tags the agent with a new joiner.",
        "Create access — the agent creates the company email through Google Workspace and sends the Slack invite.",
        "Send the details — the agent emails the onboarding information to the joiner.",
        "Offboard — for leavers, the agent revokes access across the connected services.",
      ],
      results:
        "Company email, Slack invite and joining details now start from one Slack message, and the same agent removes access when someone leaves.",
    },
  },
  {
    slug: "screenly",
    title: "Screenly",
    category: "ai",
    tag: "Voice AI agent",
    summary:
      "A voice AI interviewer for first-round engineering hiring. It studies the resume and job description, holds the live interview, asks up to 3 cross-questions per topic, and gives recruiters a scorecard with every quote checked against the transcript.",
    tech: ["Python", "LiveKit Agents", "Deepgram", "Gemini", "Next.js", "PostgreSQL"],
    githubUrl: "https://github.com/Yashkhurana13/ai-interviewer",
    demoUrl: "",
    image: "",
    cover: "screenly",
    details: {
      problem:
        "A first screening call takes an engineer or recruiter about 45 minutes, and the notes that come out of it are hard to compare between candidates.",
      built:
        "A voice AI interviewer that plans each interview from the resume and job description, holds it live, and gives recruiters a scorecard they can read in minutes. A person always makes the hiring decision.",
      how: "Three roles share the live call: a talker keeps the conversation flowing, a judge spots claims made without proof, and a third role asks up to 3 cross-questions per topic. Code, not the model, controls the plan and the clock, for calls of up to 45 minutes, and a candidate can rejoin after a dropped connection. After the call, code checks every quote behind a score against the transcript.",
      results:
        "A working prototype that covers the full flow, from consent and resume upload to the voice interview, recording and scorecard, with 80+ automated tests. Next step: a recorded demo interview.",
    },
  },
  {
    slug: "twiggy-genie",
    title: "Twiggy Genie",
    category: "web",
    tag: "AI assistant · MCP server",
    summary:
      "Order food by chat or voice in 3 languages, across 120 restaurants and 3,000 dishes. Guardrails cover diet, allergy and budget, and nothing is ordered without a clear yes. Any AI client can connect through its MCP server.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "MCP", "Vercel AI SDK", "Gemini", "Groq"],
    githubUrl: "https://github.com/Yashkhurana13/twiggy-genie",
    demoUrl: "https://twiggy-genie-five-theta.vercel.app",
    image: "",
    cover: "twiggy",
    details: {
      problem:
        "An assistant that can order for you can also order the wrong thing: a dish with an allergen, something over budget, or a meal you never agreed to.",
      built:
        "A full ordering site with an assistant that works by chat or voice in English, Hindi and Hinglish. Any AI client can order through the same MCP server. Payments and deliveries are simulated.",
      how: "The model only suggests. Code enforces diet, allergy and budget limits and reads the final yes, and the model never receives the ID needed to place an order. If Gemini is busy, Groq takes over, and a basic mode keeps ordering working without any AI.",
      results:
        "Live with ready-made demo profiles. Replies that need an AI model took about 2.4 seconds (median) in the latest test run.",
    },
  },
];
