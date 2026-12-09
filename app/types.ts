import type { PortfolioCard, PortfolioSection } from "../content/sections";

export type Section = PortfolioSection & {
  id: string;
  order_index: number;
};

export type Link = { label: string; url: string };

export type Card = Omit<PortfolioCard, "image" | "audio" | "audioLength"> & {
  id: string;
  section_id: string;
  order_index: number;
  image_url?: string;
  audio_url?: string;
  audio_length?: string;
};
