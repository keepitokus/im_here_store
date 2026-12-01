import Image from "next/image";
import type { PhotoSpreadProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookCover({ content, photo, wash }: PhotoSpreadProps) {
  return (
    <div className={styles.coverSpread}>
      <div className={styles.coverPhoto}>
        <Image
          src={photo.dataUrl}
          alt={photo.altText}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 640px"
          className={styles.image}
        />
        <div className={styles.coverGradient} />
        <div className={styles.coverCaption}>
          {photo.caption}
        </div>
      </div>

      <div
        className={`${styles.coverPanel} ${wash}`}
      >
        <p className={styles.coverKicker}>
          Коллекционное цифровое издание · Лист I
        </p>

        <div className={styles.coverText}>
          <h2 className={styles.coverTitle}>
            {content.coverTitle.replaceAll(" · ", "\u00a0· ")}
          </h2>
          <p className={styles.coverSubtitle}>
            {content.coverSubtitle}
          </p>
          {content.dedication && (
            <p className={styles.coverDedication}>
              {content.dedication}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
