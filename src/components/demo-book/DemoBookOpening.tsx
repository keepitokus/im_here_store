import Image from "next/image";
import type { PhotoSpreadProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookOpening({ content, photo, wash }: PhotoSpreadProps) {
  const introQuote =
    content.answers.howWeMet ||
    content.answers.vividMemory ||
    content.answers.mainGreeting ||
    content.answers.firstAchievements ||
    "";

  return (
    <div className={styles.openingSpread}>
      <div className={styles.openingText}>
        <p className={styles.spreadKicker}>
          Пролог · С чего начинается память
        </p>
        <blockquote className={styles.openingQuote}>
          <p className={styles.quoteText}>
            «{introQuote}»
          </p>
          <footer className={styles.quoteAttribution}>
            — {content.dedication || content.coverTitle}
          </footer>
        </blockquote>
        <p className={styles.note}>
          Каждая страница бережно хранит ваши подлинные слова и фотографии.
        </p>
      </div>

      <div className={`${styles.openingPanel} ${wash}`}>
        <figure className={styles.openingCard}>
          <div className={styles.framedPhoto}>
            <Image
              src={photo.dataUrl}
              alt={photo.altText}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.photoCaption}>
            <span className={styles.captionKicker}>
              {photo.roleLabel}
            </span>
            <p className={styles.captionTitle}>
              {photo.caption}
            </p>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
