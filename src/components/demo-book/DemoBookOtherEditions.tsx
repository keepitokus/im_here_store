import Link from "next/link";
import { PRODUCTS_CATALOG, PRODUCT_SLUGS } from "@/lib/catalog";
import type { OtherEditionsProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookOtherEditions({ slug }: OtherEditionsProps) {
  return (
    <nav aria-labelledby="other-demo-editions" className={styles.otherEditions}>
      <h2 id="other-demo-editions" className={styles.otherEditionsTitle}>Другие примеры книг</h2>
      <ul className={styles.editionLinks}>
        {PRODUCT_SLUGS.filter((editionSlug) => editionSlug !== slug).map((editionSlug) => (
          <li key={editionSlug}>
            <Link href={`/demo/demo-book/${editionSlug}`} className={styles.editionLink}>
              {PRODUCTS_CATALOG[editionSlug].title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
