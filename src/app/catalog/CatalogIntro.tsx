import { PRODUCT_SLUGS } from "@/lib/catalog";
import styles from "./page.module.css";

export function CatalogIntro() {
  return (
    <div className={styles.intro}>
      <p className={styles.label}>
        Коллекция изданий «Я здесь» · {PRODUCT_SLUGS.length} книги
      </p>
      <h1 className={styles.title}>
        Кому вы хотите подарить историю?
      </h1>
      <p className={styles.description}>
        Каждое издание оформлено как дорогой фотоальбом: со своей палитрой,
        обложкой, хронологией и личным письмом в финале.
      </p>
    </div>
  );
}
