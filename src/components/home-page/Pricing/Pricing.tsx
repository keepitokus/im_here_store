import { EditionCards } from "@/components/edition-card/EditionCards";
import cardStyles from "@/components/edition-card/EditionCards.module.css";
import { CardCarousel } from "../CardCarousel/CardCarousel";
import styles from "./Pricing.module.css";

export function Pricing() {
  return (
    <section id="pricing" className={styles.root} aria-labelledby="pricing-title">
      <div className={"layout-container " + styles.layout}>
        <div className={styles.heading}>
          <p className={styles.label}>
            Честные условия и фиксированные цены
          </p>
          <h2 id="pricing-title" className={styles.title}>
            Прозрачная стоимость без скрытых подписок
          </h2>
          <p className={styles.description}>
            Вы платите один раз при публикации готовой книги. Предпросмотр
            до оплаты бесплатен.
          </p>
        </div>

        <CardCarousel
          desktopColumns={2}
          previousLabel="Предыдущее издание"
          nextLabel="Следующее издание"
          trackClassName={cardStyles.carousel}
        >
          <EditionCards heading="h3" />
        </CardCarousel>
      </div>
    </section>
  );
}
