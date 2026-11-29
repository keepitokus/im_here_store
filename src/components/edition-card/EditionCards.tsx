import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ProductCover } from "@/components/product-cover/ProductCover";
import { PRODUCTS_CATALOG } from "@/lib/catalog";
import { formatRublesFromKopecks } from "@/lib/utils";
import { EDITION_CARDS } from "./EditionCards.data";
import type { EditionCardsProps } from "./EditionCards.types";
import styles from "./EditionCards.module.css";

export function EditionCards({ heading: Heading }: EditionCardsProps) {
  return EDITION_CARDS.map((edition) => (
    <article className={"group " + styles.card + " " + edition.paperTone} key={edition.slug}>
      <div className={styles.summary}>
        <span className={styles.badge + " " + edition.accentBadge}>{edition.occasionTag}</span>
        <Heading className={styles.cardTitle}>{edition.title}</Heading>
        <p className={styles.cardDescription}>{edition.subtitle}</p>
      </div>

      <ProductCover
        image={edition.scenePhoto}
        alt={edition.sceneAlt}
        title={edition.coverMiniTitle}
        spineClassName={edition.spineColor}
      />

      <div className={styles.details}>
        <ul className={styles.terms} role="list">
          <li className={styles.term}>
            <CheckCircle2 className={styles.check} aria-hidden="true" />
            <span>{edition.duration}</span>
          </li>
          <li className={styles.term}>
            <CheckCircle2 className={styles.check} aria-hidden="true" />
            <span>{edition.note}</span>
          </li>
        </ul>

        <footer className={styles.cardFooter}>
          <dl className={styles.priceGroup}>
            <dt className={styles.priceLabel}>Стоимость книги</dt>
            <dd className={styles.price}>
              {formatRublesFromKopecks(PRODUCTS_CATALOG[edition.slug].initialPriceKopecks)}
            </dd>
          </dl>
          <Link href={`/create/${edition.slug}`} className={styles.createLink + " " + edition.buttonBg}>
            Создать книгу <ArrowRight className={styles.arrow} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </article>
  ));
}
