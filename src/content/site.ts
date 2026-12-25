export const site = {
  name: "Yash Khurana",
  url: "https://yashkhurana.dev",
  email: "khuranay250@gmail.com",
  emailUrl: "mailto:khuranay250@gmail.com?subject=Opportunity",
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/Yashkhurana13",
  linkedinUrl: "https://www.linkedin.com/in/yashkhurana13",
  title: "Yash Khurana — AI engineer: LLM agents, voice AI & full-stack",
  description:
    "Yash Khurana builds autonomous LLM agents, voice AI and the full-stack platforms that run them. B.Tech 2027. Open to AI internships that lead to full-time.",
  hero: {
    eyebrow: "Open to internships → full-time · available now",
    heading: "AI agents, voice AI and the platforms",
    accent: "that run them.",
    intro:
      "I'm Yash, an AI engineer who builds autonomous LLM agents, voice AI and the full-stack platforms behind them. I built an agent that writes, tests and repairs its own web scrapers, used by QA across 280+ government tender sites. I'm looking for an AI internship at an early-stage startup that can grow into a full-time role.",
  },
  skills: [
    "Python",
    "TypeScript",
    "Node.js",
    "React",
    "Next.js",
    "LLM agents & MCP",
    "LangChain",
    "LangGraph",
    "LiveKit",
    "Gemini",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Terraform",
  ],
  strengths: [
    {
      title: "Agents that fix their own mistakes",
      description:
        "Custom MCP tools, validation gates and self-repair loops.",
      symbol: "agent",
    },
    {
      title: "Full-stack and cloud",
      description:
        "Next.js and PostgreSQL through to AWS deploys, OAuth 2.0 connectors and role-based access.",
      symbol: "app",
    },
    {
      title: "AI with guardrails",
      description:
        "Code controls the rules, the clock and the final yes, backed by automated tests.",
      symbol: "data",
    },
  ],
  about:
    "AI/ML intern at an AI product studio in Hyderabad and B.Tech Computer Science student (2027). I work with LangChain, LangGraph, MCP, Python, TypeScript and AWS, and I like taking products from first idea to deployment. Oracle Certified Generative AI and Data Science Professional. Top 1,500 in Google Big Code 2026.",
  contact: {
    heading: "Hiring for an early-stage team?",
    description: "Let's talk. I reply within 24 hours.",
  },
};

export function profileLinks() {
  return [
    { label: "Email", href: site.emailUrl },
    { label: "GitHub", href: site.githubUrl },
    { label: "LinkedIn", href: site.linkedinUrl },
  ].filter((link) => link.href);
}
