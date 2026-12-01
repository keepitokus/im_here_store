import type { ReactNode } from "react";
import type { ProductSlug } from "@/lib/catalog";
import type { DemoSampleBook, DemoSamplePhoto } from "@/lib/demo-books";

export interface EditionProps {
  slug: ProductSlug;
  title: string;
  price: number;
  accent: string;
}

export interface DemoBookProps extends EditionProps {
  sample: DemoSampleBook;
  wash: string;
}

export type HeaderProps = Pick<EditionProps, "slug" | "title">;

export type OtherEditionsProps = Pick<EditionProps, "slug">;

export interface PanoramaProps {
  photo: DemoSamplePhoto;
}

export interface PhotoSpreadProps extends PanoramaProps {
  content: DemoSampleBook["content"];
  wash: string;
}

export interface CollageProps {
  photos: DemoSamplePhoto[];
}

export interface FinaleProps extends EditionProps {
  photo: DemoSamplePhoto;
  disclaimer: string;
  wash: string;
}

export interface SpreadProps {
  label: string;
  children: ReactNode;
}
