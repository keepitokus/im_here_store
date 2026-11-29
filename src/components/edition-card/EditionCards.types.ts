import type { ProductSlug } from "@/lib/catalog";

export interface EditionCardData {
  slug: ProductSlug;
  title: string;
  subtitle: string;
  duration: string;
  note: string;
  occasionTag: string;
  scenePhoto: string;
  sceneAlt: string;
  coverMiniTitle: string;
  paperTone: string;
  spineColor: string;
  accentBadge: string;
  buttonBg: string;
}

export interface EditionCardsProps {
  heading: "h2" | "h3";
}
