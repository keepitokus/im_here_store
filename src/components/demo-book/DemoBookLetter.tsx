import Image from "next/image";
import { BrandLogo } from "@/components/brand-logo";
import { MailOpen } from "lucide-react";
import type { PhotoSpreadProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookLetter({ content, photo, wash }: PhotoSpreadProps) {
  return (
    <div
      className={`${styles.letter} ${wash}`}
    >
      <div className={styles.letterPhotoColumn}>
        <div className={styles.letterCard}>
          <div className={styles.framedPhoto}>
            <Image
              src={photo.dataUrl}
              alt={photo.altText}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className={styles.image}
            />
          </div>
          <div className={styles.letterCaption}>
            <strong>{photo.roleLabel}:</strong> {photo.caption}
          </div>
        </div>
      </div>

      <article className={`${styles.letterPaper} paper-shadow`}>
        <div className={styles.letterHeading}>
          <span className={styles.letterHeadingLabel}>
            <MailOpen className={styles.letterIcon} />
            Запечатанное письмо
          </span>
        </div>
        <h3 className={styles.spreadTitle}>
          {content.finalLetterTitle}
        </h3>
        <p className={styles.letterText}>
          «{content.finalLetterBody}»
        </p>
        <div className={styles.letterFooter}>
          <span className={styles.note}>
            {content.dedication}
          </span>
          <BrandLogo size="header" />
        </div>
      </article>
    </div>
  );
}
