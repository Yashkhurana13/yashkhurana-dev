export const site = {
  name: "Yash Khurana",
  url: "https://yashkhurana.dev",
  email: "khuranay250@gmail.com",
  emailUrl: "mailto:khuranay250@gmail.com?subject=Opportunity",
  resumeUrl: "/resume.pdf",
  githubUrl: "https://github.com/Yashkhurana13",
  linkedinUrl: "https://www.linkedin.com/in/yashkhurana13",
  title: "Yash Khurana — AI engineer: LLM agents & full-stack",
  description:
    "Yash Khurana builds LLM agents and full-stack web apps. B.Tech 2027, shipping production AI agents at an AI product studio. Open to internships that lead to full-time.",
  hero: {
    eyebrow: "Open to internships → full-time · available now",
    heading: "AI agents and web apps,",
    accent: "built to earn their keep.",
    intro:
      "I'm Yash, a CS student (B.Tech 2027) who ships production AI agents. At an AI product studio I built an agent that writes, tests and repairs its own web scrapers, used by QA across 280+ tender sites. I'm looking for an early-stage startup where I can grow into a full-time engineer.",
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
    "Gemini",
    "PostgreSQL",
    "Docker",
    "AWS",
  ],
  strengths: [
    {
      title: "LLM agents, end to end",
      description:
        "Agents with real tools: MCP, browser automation, self-repair loops and the checks that tell you when they're wrong.",
      symbol: "agent",
    },
    {
      title: "Full-stack product work",
      description:
        "From database to UI: payments, auth, real-time updates, and deploys that stay up.",
      symbol: "app",
    },
    {
      title: "Proof that it works",
      description:
        "Benchmarks and tests before claims: a 25-site evaluation set for the tender agent, 80+ automated tests on Screenly.",
      symbol: "data",
    },
  ],
  about:
    "Computer Science student (B.Tech 2027) who already ships production AI agents at an AI product studio in Hyderabad. Oracle Certified Generative AI Professional and Data Science Professional. Top 1,500 in Google Big Code 2026. Available immediately, remote or relocation.",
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
