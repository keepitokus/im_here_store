import { BrandLogo } from "@/components/brand-logo";
import { ChooseGiftLink } from "../ChooseGiftLink/ChooseGiftLink";
import styles from "./ClosingCta.module.css";

export function ClosingCta() {
  return (
    <section className={styles.root}>
      <div className={"layout-container " + styles.layout}>
        <div className={styles.logo}>
          <BrandLogo size="lg" variant="light" />
        </div>
        <h2 className={styles.title}>
          У каждого близкого человека есть история. Начните со своей.
        </h2>
        <p className={styles.description}>
          Выберите повод, посмотрите живой пример книги и соберите подарок,
          который сохранит ваши самые тёплые слова.
        </p>
        <div className={styles.actions}>
          <ChooseGiftLink />
        </div>
      </div>
    </section>
  );
}
