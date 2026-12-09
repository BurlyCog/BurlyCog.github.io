import { sections as contentSections } from "../../content/sections";
import type { Card, Section } from "../types";

/**
 * Adapt the easy-to-edit nested content file to the flat shape used by the UI.
 * IDs and ordering are generated from array position; do not maintain them by hand.
 */
const sections: Section[] = contentSections.map((section, sectionIndex) => ({
  ...section,
  id: section.slug,
  order_index: sectionIndex + 1,
}));

const cards: Card[] = sections.flatMap((section) =>
  section.cards.map((card, cardIndex) => ({
    ...card,
    id: `${section.slug}-${cardIndex + 1}`,
    section_id: section.id,
    order_index: cardIndex + 1,
    image_url: card.image,
    audio_url: card.audio,
    audio_length: card.audioLength,
  }))
);

export function getSections(): Section[] {
  return sections;
}

export function getCards(): Card[] {
  return cards;
}

export function getSectionBySlug(slug: string): Section | null {
  return sections.find((section) => section.slug === slug) ?? null;
}

export function getCardsBySectionSlug(slug: string): Card[] {
  const section = getSectionBySlug(slug);
  return section ? cards.filter((card) => card.section_id === section.id) : [];
}
