/**
 * PORTFOLIO CONTENT
 *
 * HOW TO ADD A CARD
 * 1. Find the section it belongs to.
 * 2. Copy a card template and paste it inside that section's cards array.
 * 3. Edit the fields. Remove optional fields you do not need.
 * 4. Use a public image URL, or put the file in public/images and use "/images/name.webp".
 * 5. Commit and push. Vercel redeploys when Git integration is connected.
 *
 * PROJECT CARD TEMPLATE:
 * {
 *   type: "project",
 *   title: "Project name",
 *   subtitle: "Short category or role",
 *   description: "One or two sentences describing the work.",
 *   points: ["What it does", "How it works", "Outcome"],
 *   tags: ["python", "machine-learning"],
 *   links: [{ label: "GitHub", url: "https://github.com/username/repository" }],
 *   image: "/images/project-cover.webp",
 * },
 *
 * ART CARD TEMPLATE:
 * {
 *   type: "painting",
 *   title: "Untitled 01",
 *   subtitle: "Oil on canvas",
 *   description: "Optional artwork description.",
 *   points: ["2026", "30 x 40 cm"],
 *   tags: ["painting", "oil"],
 *   links: [],
 *   image: "https://example.com/artwork.jpg",
 * },
 *
 * Section order and card order are the order written in this file.
 * Every field except type and title is optional.
 */

export type CardLink = { label: string; url: string };

export type PortfolioCard = {
  type: "project" | "painting";
  title: string;
  subtitle?: string;
  description?: string;
  points?: string[];
  tags?: string[];
  links?: CardLink[];
  image?: string;
  audio?: string;
  audioLength?: string;
};

export type PortfolioSection = {
  slug: string;
  name: string;
  cards: PortfolioCard[];
};

/** Keep this array in sidebar order and each cards array in display order. */
export const sections: PortfolioSection[] = [
  { slug: "about", name: "About", cards: [] },
  { slug: "projects", name: "Projects", cards: [] },
  { slug: "experience", name: "Experience", cards: [] },
  { slug: "achievements", name: "Achievements", cards: [] },
  { slug: "art", name: "Art", cards: [] },
];
