import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { PRODUCT_SLUGS, PRODUCTS_CATALOG, type ProductSlug } from "@/lib/catalog";
import { DEMO_SAMPLE_BOOKS } from "@/lib/demo-books";
import { DEMO_CHOICES } from "@/lib/demo-choices";
import { LANDINGS } from "@/lib/landing";
import { DemoChoices } from "./DemoChoices/DemoChoices";
import type { DemoChoice } from "./DemoChoices/DemoChoices.types";
import styles from "./page.module.css";

export default function DemoPage() {
  const choices = Object.fromEntries(PRODUCT_SLUGS.map((slug) => [slug, {
    ...DEMO_CHOICES[slug],
    title: PRODUCTS_CATALOG[slug].title,
    cover: DEMO_SAMPLE_BOOKS[slug].coverImage,
    accent: LANDINGS[slug].ink,
  }])) as Record<ProductSlug, DemoChoice>;
  return (
    <div className={styles.shell}>
      <SiteHeader />
      <main className={"layout-container " + styles.main}>
        <div className={styles.interactive}>
          <Suspense fallback={<p aria-busy="true">Загрузка…</p>}>
            <DemoChoices choices={choices} />
          </Suspense>
        </div>
        <noscript>
          <div className={styles.noScript}>
            <h1 className={styles.title}>Выберите издание</h1>
            <ul className={styles.editions}>
              {PRODUCT_SLUGS.map((slug) => (
                <li key={slug} className={styles.edition}>
                  <h2 className={styles.editionTitle}>{choices[slug].title}</h2>
                  <div className={styles.links}>
                    <Link href={`/demo/about/${slug}`}>О подарке</Link>
                    <Link href={`/demo/demo-book/${slug}`}>Пролистать пример</Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </noscript>
      </main>
      <SiteFooter />
    </div>
  );
}
