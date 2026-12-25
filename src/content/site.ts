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
    "Yash Khurana builds autonomous LLM agents, voice AI and the full-stack platforms that run them. Skilled in LangChain, LangGraph, RAG, MCP, Python, TypeScript and AWS. Open to AI internships that lead to full-time.",
  hero: {
    eyebrow: "Open to internships → full-time · available now",
    heading: "AI agents, voice AI and the platforms",
    accent: "that run them.",
    intro:
      "I'm Yash, an AI engineer who builds autonomous LLM agents, voice AI and the full-stack platforms that run them. I'm skilled in LangChain, LangGraph, RAG, MCP, Python, TypeScript and AWS, with hands-on experience taking products from first idea to deployment. I'm looking for an AI internship at an early-stage startup that can grow into a full-time role.",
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
    "RAG",
    "LiveKit",
    "Gemini",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Terraform",
  ],
  strengths: [
    {
      title: "AI agents, RAG and voice",
      description:
        "LangChain, LangGraph, MCP, tool calling, multi-agent systems and real-time voice with LiveKit.",
      symbol: "agent",
    },
    {
      title: "Full-stack development",
      description:
        "React, Next.js, Node.js, Python and PostgreSQL, with REST APIs, OAuth 2.0 and role-based access.",
      symbol: "app",
    },
    {
      title: "Cloud and deployment",
      description:
        "AWS, Terraform, Docker and CI/CD, from first commit to a running product.",
      symbol: "data",
    },
  ],
  about:
    "AI/ML intern at an AI product studio in Hyderabad and B.Tech Computer Science student (2027). I work across the whole product: the agent, the backend, the interface and the cloud it runs on. Oracle Certified Generative AI Professional and Data Science Professional. Top 1,500 in Google Big Code 2026, with 250+ LeetCode problems solved.",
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
