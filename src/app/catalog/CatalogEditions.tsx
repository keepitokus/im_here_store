import { EditionCards } from "@/components/edition-card/EditionCards";
import styles from "@/components/edition-card/EditionCards.module.css";

export function CatalogEditions() {
  return (
    <div className={styles.grid}>
      <EditionCards heading="h2" />
    </div>
  );
}
