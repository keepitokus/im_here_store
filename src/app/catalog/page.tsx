import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { CatalogIntro } from "./CatalogIntro";
import { CatalogEditions } from "./CatalogEditions";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Каталог цифровых книг-подарков",
  description:
    "Четыре коллекционные цифровые книги: «Мама, спасибо» (5 990 ₽), «Наша история» (4 990 ₽), «Твой день» (5 990 ₽) и «Мой первый год» (4 990 ₽).",
};

export default function CatalogPage() {
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main className={"layout-container " + styles.main}>
        <CatalogIntro />
        <CatalogEditions />
      </main>
      <SiteFooter />
    </div>
  );
}
