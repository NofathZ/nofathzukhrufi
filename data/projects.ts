export interface Project {
  slug: string;
  title: string;
  type: string;
  /** One line shown on the home page cards and list. */
  summary: string;
  /** Shown as a large card with a visual on the home page. The rest go in the "Also built" list. */
  featured?: boolean;
  /** Live site. Leave out when there is no public URL. */
  link?: string;
  overview: string;
  problem: string;
  /** "<Role title> - <what was done>". The part before " - " is shown as the short role. */
  role: string;
  technologies: string[];
  solution: string;
  result: string;
  impact: string;
  /** Path under /public, e.g. "/projects/giliFast.png". Without one, the card shows a typographic tile. */
  image?: string;
}

/**
 * Order matters: it sets the 01, 02, 03 numbering and the "next project"
 * link. Featured projects come first.
 */
export const projects: Project[] = [
  {
    slug: "gilifast",
    title: "GiliFast",
    type: "Web (Fullstack)",
    summary:
      "A small-boat ticketing platform for Indonesia: customer booking, an operator back office and a platform admin console.",
    featured: true,
    link: "https://www.gilifast.com",
    overview:
      "GiliFast is a live small-boat ticketing platform for Indonesia. Customers search departures, book and pay; operators run their schedules, departures, point of sale, cash and reporting; and admins onboard operators, handle refunds and tune the platform's economics. It is mobile-first, and every customer-facing time is shown in WITA (Asia/Makassar).",
    problem:
      "Booking a small boat is split across many separate operators, each with its own schedule and way of selling tickets. Customers need one place to compare departures and pay, while operators need tools to run their own departures, and the platform needs a way to onboard operators, refund customers and control its own economics.",
    role:
      "Fullstack Developer - Builds and maintains features across the customer booking flow, the operator back office and the admin console, as part of a small team. Works on the frontend, server actions, database design and integrations.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "DOKU",
      "PayPal",
      "next-intl",
    ],
    solution:
      "One Next.js application with three separate surfaces: customer, operator and admin, each with its own sign-in. Customers search, book, pay and check in with a QR ticket. Payments run through DOKU Checkout with PayPal as the backup for cards DOKU declines. The customer site is available in English, Indonesian, Chinese and Japanese. Integrations fall back to mocks when keys are missing, so a fresh clone still runs.",
    result:
      "A live MVP. Customers can search, book, pay and check in. Operators run schedules, departures, point of sale, cash and reporting. Admins onboard operators, handle refunds and tune platform economics. The codebase ships behind CI, security scans and a documented release process.",
    impact:
      "Gives passengers one place to book a boat and gives operators a back office they did not have before, with refunds, reporting and payments handled in one system.",
  },
  {
    slug: "bima-utama",
    title: "Bima Utama",
    type: "Web (Fullstack)",
    summary:
      "A modern web presence for an industrial machinery maintenance company: products, services, news and careers.",
    featured: true,
    link: "https://bimautama.com",
    overview:
      "CV Bima Utama is an industrial machinery maintenance and services provider. Built a modern web presence to showcase their products, services, company updates, and career opportunities to potential clients and job seekers.",
    problem:
      "The previous website lacked complete product and service information, had outdated design, no news/updates section, and no career page to attract potential employees. This limited their online visibility and professional brand presence.",
    role:
      "Fullstack Developer - Built the entire application from scratch to production deployment. Handled frontend development, backend architecture, database design, and deployment infrastructure.",
    technologies: ["React.js", "Node.js", "Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
    solution:
      "Developed a modern, responsive Single Page Application (SPA) with comprehensive product showcase, detailed service descriptions, news/blog section for company updates, and a dedicated careers page. Prioritized user experience and SEO optimization throughout.",
    result:
      "Professional and modern website with complete product and service information. Career page provides a dedicated channel for recruitment. News section enables regular company updates. Solid foundation for future scalability and feature additions.",
    impact:
      "Established professional online presence for the company. Enhanced credibility in the industrial manufacturing and services sector. Created new recruitment channel through careers page. Provided scalable platform for future growth and expansion.",
  },
  {
    slug: "secangkir-kata",
    title: "Secangkir Kata",
    type: "Web (Fullstack)",
    summary:
      "A contextual reading library in Indonesian: find passages and reflections from books based on what you are going through.",
    featured: true,
    link: "https://secangkirkata.nofathzukhrufi.xyz",
    overview:
      "Secangkir Kata is a contextual reading library. Some words find us at the right time: it helps people discover meaningful passages, ideas and reflections from books based on what they are going through, such as heartbreak, grief, career setbacks, loneliness or self-improvement. The site is in Indonesian.",
    problem:
      "People looking for comfort or perspective in books rarely know which book, or which page, speaks to their situation. Generic quote collections strip passages of their context, and search engines return quantity over relevance.",
    role:
      "Fullstack Developer - Designed and built the whole product: the content model, search, interface, safeguarding notes, tests and CI.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "Zod",
      "Vitest",
    ],
    solution:
      "Readings, books and topics live as JSON files that are validated with Zod when the site builds, so invalid content fails the build instead of reaching readers. Search is an in-memory keyword search tuned for Indonesian that maps what a visitor writes to a topic, with no AI involved. The interface (a design called Meadow) has a topic browser, reading pages and an about page with an important-notes section. A safeguarding document sets the tone and points to a crisis helpline.",
    result:
      "The foundation phase is shipped and live: a browsable site on JSON content with search, topics, reading pages and tests, built by a pipeline that runs lint, typecheck, tests and security scans. Readings are written from quotes the owner supplies, so the library is still growing.",
    impact:
      "A calm place to find a relevant passage without being preached to, designed to leave the reader steadier and more hopeful, and a foundation that can take new books, topics and languages without a rewrite.",
  },
  {
    slug: "nofy",
    title: "Nofy",
    type: "Desktop (macOS)",
    summary:
      "A Dynamic Island-style pill for Macs without a notch: Now Playing, a file shelf and clipboard history at the top of the screen.",
    featured: true,
    link: "https://nofy.nofathzukhrufi.xyz",
    overview:
      "Nofy is a native macOS menu bar app for Macs without a notch: Mac mini, Mac Studio, iMac and external displays. A small black pill sits at the top center of the screen and grows when you hover over it or when something happens. It runs entirely on your Mac, makes no network calls and collects nothing.",
    problem:
      "Notched MacBooks got a useful strip of screen at the top for what is playing and quick actions. Desktop Macs and external displays have nothing like it, so music controls, recent copies and files in transit are scattered across other windows and apps.",
    role:
      "Developer - Designed and built the whole product: the interface, the Swift code, tests, CI, the release process and the landing page.",
    technologies: [
      "Swift 6",
      "SwiftUI",
      "AppKit",
      "Swift Package Manager",
      "Swift Testing",
      "AppleScript",
    ],
    solution:
      "The island is a floating panel that never takes keyboard focus and hides in full-screen apps. Its top corners flare into the menu bar like a real notch. The expanded panel has a Home page with two widgets and pages for Now Playing (Music and the Spotify desktop app), a Shelf of named trays where you drop files and drag them out again, and Clipboard history that skips passwords and other secret items. Logic lives in a separate library with no UI imports, so it can be tested on its own.",
    result:
      "Released as version 0.2.1 with a settings window, open at login, Reduce Motion support and an app icon. A pipeline runs lint, build, tests and packaging on macOS, plus a secret scan. A landing page with an interactive demo is deployed on Vercel.",
    impact:
      "Gives desktop Macs the notch-style island they were missing, with a privacy-first design: no accounts, no network and no tracking.",
  },
];

export function shortRole(project: Project): string {
  return project.role.split(" - ")[0];
}

/** "Web (Fullstack)" becomes "Web · Fullstack". */
export function typeLabel(project: Project): string {
  return project.type.replace(/\s*\((.*)\)/, " · $1");
}

export function projectNumber(index: number): string {
  return String(index + 1).padStart(2, "0");
}
