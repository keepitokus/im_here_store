import Image from "next/image";
import type { PhotoSpreadProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookStory({ content, photo, wash }: PhotoSpreadProps) {
  const secondaryStory =
    content.answers.firstDate ||
    content.answers.whatSheTaught ||
    content.answers.whyWeLoveYou ||
    content.answers.monthsHighlights ||
    "";

  return (
    <div className={styles.storySpread}>
      <div className={styles.storyPhoto}>
        <Image
          src={photo.dataUrl}
          alt={photo.altText}
          fill
          sizes="(max-width: 1024px) 100vw, 520px"
          className={styles.image}
        />
      </div>
      <div className={styles.storyPanel}>
        <div className={styles.storyBody}>
          <p className={styles.spreadKicker}>
            Глава истории · {photo.roleLabel}
          </p>
          <h3 className={styles.spreadTitle}>
            {content.chapters[0]?.title || "Моменты, которые остаются с нами"}
          </h3>
          <p className={styles.storyText}>
            {content.chapters[0]?.body}
          </p>
          {secondaryStory && (
            <div className={`${styles.secondaryStory} ${wash}`}>
              <h4 className={styles.secondaryTitle}>
                {content.chapters[1]?.title || "То, что особенно дорого"}
              </h4>
              <p className={styles.secondaryText}>
                {secondaryStory}
              </p>
            </div>
          )}
        </div>

        <div className={styles.storyCaption}>
          На фотографии: {photo.caption}
        </div>
      </div>
    </div>
  );
}
