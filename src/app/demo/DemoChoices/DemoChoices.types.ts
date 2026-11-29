import type { ProductSlug } from "@/lib/catalog";

export interface DemoChoice {
  title: string;
  description: string;
  photo: string;
  cover: string;
  accent: string;
}

export interface DemoChoicesProps {
  choices: Record<ProductSlug, DemoChoice>;
}
