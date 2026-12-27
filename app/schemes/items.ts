export interface SchemeItem {
  id: string;
  title: string;
  description?: string;
  /** Optional live site URL (internal route or external https:// link). */
  href?: string;
  /** GitHub repository URL, e.g. "https://github.com/amohapatra16/my-project". */
  githubUrl?: string;
  /** Demo video URL (e.g. YouTube, Loom, Vimeo, or any hosted video link). */
  demoVideoUrl?: string;
  year?: string;
  tag?: string;
  accent?: string;
}

export interface MiscItem extends SchemeItem {
  /** Route slug for /schemes/[slug]. */
  slug: string;
  /** Optional paragraphs shown on the item's dedicated page. */
  body?: string[];
}

/**
 * Add your projects here. Set `githubUrl` and `demoVideoUrl` to activate the links.
 */
export const projects: SchemeItem[] = [
  {
    id: "01",
    title: "Truss",
    description:
      "Keeps design consistent and uniform across your entire repository.",
    githubUrl: "https://github.com/amohapatra16/Truss",
    accent: "#a6290d",
  },
  {
    id: "02",
    title: "Ruci",
    description:
      "Curate and organize your taste in one place, across platforms.",
    githubUrl: "https://github.com/amohapatra16/Ruci",
    accent: "#333333",
  },
  {
    id: "03",
    title: "Clove",
    description:
      "AI agent that reads developer docs to map one API’s outputs to another’s required inputs, flagging gaps and the hardest requirements.",
    githubUrl: "https://github.com/amohapatra16/Clove",
    accent: "#2f80ed",
  },
  {
    id: "04",
    title: "Ace",
    description:
      "Inference AI agent that turns any document into a clean, fineline diagram.",
    githubUrl: "https://github.com/amohapatra16/Ace",
    accent: "#828282",
  },
];

/**
 * Add experiments, small tools, notes, and miscellaneous tinkering here.
 * Every entry automatically gets its own page at /schemes/[slug].
 */
export const miscellaneous: MiscItem[] = [
  {
    id: "01",
    slug: "simmer-theory",
    title: "Simmer Theory",
    description: "The Perpetual Stew Potluck",
    accent: "#f2b705",
  },
  {
    id: "02",
    slug: "misc-02",
    title: "The Starlight Coast Express",
    description: "28 hours from SF to Seattle",
    accent: "#333333",
  },
  {
    id: "03",
    slug: "misc-03",
    title: "Good Birthdays and Bad Birthdays",
    description: "What makes for a good birthdate?",
    accent: "#a6290d",
  },
];

export function getMiscItem(slug: string) {
  return miscellaneous.find((item) => item.slug === slug);
}
