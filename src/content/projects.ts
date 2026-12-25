export type ProjectCategory = "ai" | "web" | "mobile";
export type ProjectCover =
  "tender" | "slack" | "screenly" | "twiggy" | "smartbite";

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
    slug: "tender-agent",
    title: "Tender Scraper Agent",
    category: "ai",
    tag: "AI agent · Professional work",
    summary:
      "Give it a tender website and it explores the site, writes a scraper, tests it and fixes its own errors until it works. Used by QA on 280+ government tender websites.",
    tech: ["TypeScript", "LLM agents", "MCP tools", "browser automation"],
    demoUrl: "",
    image: "",
    cover: "tender",
    caseStudy: {
      problem:
        "A tender-aggregation platform tracks hundreds of government and bank tender sites. Each needed a hand-written scraper, and sites change often.",
      built:
        "An agent that, given a URL, surveys the site, finds the tender list, chooses fields (title, deadline, value, documents), writes a scraping recipe, runs it on the real scraping engine and repairs it from structured errors. Admins approve with one click.",
      how: [
        "Explore — survey the website and locate the tender list, detail pages and documents.",
        "Write — choose the fields and produce a scraping recipe for the existing engine.",
        "Test and repair — run the recipe on the real scraping engine, read structured errors and fix the recipe within the job budget.",
        "Approve — hand the working recipe to an admin for one-click approval.",
      ],
      hardParts:
        "Pagination, detail pages, document downloads, pop-ups and many date formats all needed handling without site-specific code. Image CAPTCHAs use an AI solver with a human fallback. Every job has a 2-hour budget.",
      results:
        "Shipped to the team's dev environment across 3 codebases; QA uses it on 280+ tender websites. The agent produced working recipes for the majority of sites without human help.",
    },
  },
  {
    slug: "slack-hr-agent",
    title: "Slack HR Onboarding Agent",
    category: "ai",
    tag: "AI agent · Professional work",
    summary:
      "HR tags the agent in Slack with a new joiner; it creates their company email, sends the Slack invite and emails the onboarding details. For leavers, it revokes all access.",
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
        "The onboarding workflow brings company email creation, Slack invitations and onboarding emails into one Slack interaction. The agent also handles access revocation for leavers.",
    },
  },
  {
    slug: "screenly",
    title: "Screenly",
    category: "ai",
    tag: "Voice AI agent",
    summary:
      "An AI voice interviewer for first-round engineering hiring. It studies the resume and job description, plans the interview, holds it by voice and gives recruiters a scorecard backed by quotes.",
    tech: ["Python", "LiveKit Agents", "Deepgram", "Gemini", "Next.js", "PostgreSQL"],
    githubUrl: "https://github.com/Yashkhurana13/ai-interviewer",
    demoUrl: "",
    image: "",
    cover: "screenly",
    details: {
      problem:
        "A first screening call takes an engineer or recruiter about 45 minutes, and the notes that come out of it are hard to compare between candidates.",
      built:
        "A voice interviewer that plans each interview from the job description and resume, asks follow-up questions live, and turns the conversation into a scorecard. A person always makes the hiring decision.",
      how: "Three roles share the live call: a talker keeps the conversation flowing, a judge spots claims made without proof, and a third role asks up to three cross-questions per topic. Code, not the model, controls the plan and the clock. After the call, code checks every quote behind a score against the transcript.",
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
      "A food-ordering site with an assistant you can talk to in English, Hindi or Hinglish. The AI suggests, code checks the rules, and nothing is ordered without your yes.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "MCP", "Vercel AI SDK", "Gemini"],
    githubUrl: "https://github.com/Yashkhurana13/twiggy-genie",
    demoUrl: "https://twiggy-genie-five-theta.vercel.app",
    image: "",
    cover: "twiggy",
    details: {
      problem:
        "An assistant that can order for you can also order the wrong thing: a dish with an allergen, something over budget, or a meal you never agreed to.",
      built:
        "A full ordering site with 120 restaurants and 3,000 dishes, plus an assistant that works by chat or voice. Other AI clients can order through the same MCP server. Payments and deliveries are simulated.",
      how: "The model only suggests. Code enforces diet, allergy and budget limits and reads the final yes, and the model never receives the ID needed to place an order. If one model is busy, the next takes over, and a basic mode keeps ordering working without any AI.",
      results:
        "Live with ready-made demo profiles. Replies that need an AI model took about 2.4 seconds (median) in the latest test run.",
    },
  },
  {
    slug: "smartbite",
    title: "SmartBite",
    category: "mobile",
    tag: "Mobile app · AI",
    summary:
      "An Android app that recognises food from a photo, tracks meals and nutrition against your goal, sends reminders and exports PDF reports.",
    tech: ["Kotlin", "Jetpack Compose", "Firebase", "ML Kit"],
    githubUrl: "https://github.com/Yashkhurana13/ai_food_intaker",
    demoUrl: "",
    image: "",
    cover: "smartbite",
    details: {
      problem:
        "Tracking meals means identifying food, recording nutrition and keeping that information connected to a personal goal.",
      built:
        "An Android app that recognises food from a photo, tracks meals and nutrition, sends reminders and exports PDF reports.",
      how: "Kotlin and Jetpack Compose provide the Android interface. ML Kit supports food recognition, with Firebase supporting the app's data. Meal and nutrition tracking follows the user's goal.",
      results:
        "Photo-based food recognition, goal-based meal tracking, reminders and exportable PDF reports in one Android app.",
    },
  },
];
