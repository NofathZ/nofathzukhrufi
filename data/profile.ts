export const profile = {
  name: "Nofath Zukhrufi Haideal",
  email: "nofath86@gmail.com",
  headline: "I build banking systems that stay up.",
  intro:
    "A fullstack software engineer in Indonesia. 3+ years shipping fintech and digital banking products across React Native, Node.js and the microservices behind them, with a focus on security, performance and reliability.",
  status: "Open to freelance and full-time work",
  location: "Indonesia",
  socials: [
    { label: "GitHub", href: "https://github.com/NofathZ" },
    { label: "LinkedIn", href: "https://linkedin.com/in/nofathzukhrufihaideal" },
    { label: "Instagram", href: "https://instagram.com/nofath.zukhrufi" },
  ],
};

export interface Experience {
  company: string;
  detail?: string;
  role: string;
  period: string;
  desc: string;
}

export const experiences: Experience[] = [
  {
    company: "SMBC Indonesia",
    detail: "Jenius",
    role: "Digital Banking Solution Developer",
    period: "Nov 2023 — Present",
    desc: "Fullstack work on Jenius digital banking services: microservices, system performance, security and high-availability financial systems.",
  },
  {
    company: "DANA Indonesia",
    role: "Frontend Engineer Intern",
    period: "Dec 2022 — Aug 2023",
    desc: "Secure wallet infrastructure and DANA Protection features in Vue.js, for both users and admins.",
  },
  {
    company: "Pahamify",
    role: "Frontend Engineer Intern",
    period: "Feb — Jul 2022",
    desc: "Web platform performance in Vue.js, plus input on the Vue 3 migration and repository architecture.",
  },
  {
    company: "AutomateAll",
    role: "Frontend Engineer Intern",
    period: "Sep — Nov 2021",
    desc: "High-performance Next.js web apps, focused on UI implementation and agile delivery.",
  },
];

export const focusAreas = [
  {
    title: "Fintech & digital banking",
    desc: "Microservices, Redis, security and high availability for systems that move money.",
  },
  {
    title: "Web & mobile frontends",
    desc: "React, React Native, Next.js and Vue: fast, accessible interfaces for customers and admins.",
  },
  {
    title: "Cloud & DevOps",
    desc: "Kubernetes, OpenShift, Helm and ArgoCD: shipping through GitOps pipelines.",
  },
];

export const skills = [
  "ReactJS",
  "React Native",
  "NestJS",
  "Node.js",
  "Redis",
  "Kubernetes",
  "OpenShift",
];
