import Image from "next/image";
import type { CollageProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookCollage({ photos }: CollageProps) {
  return (
    <div className={styles.collage}>
      <div className={styles.collageHeader}>
        <div>
          <p className={styles.collageKicker}>
            Фотоархив книги · Единая семейная история
          </p>
          <h3 className={styles.spreadTitle}>
            Шесть глав в фотографиях
          </h3>
        </div>
        <span className={styles.note}>
          В вашей книге может быть до 30 собственных снимков
        </span>
      </div>

      <div className={styles.photoGrid}>
        {photos.map((photo) => (
          <figure
            key={photo.id}
            className={styles.photoCard}
          >
            <div className={styles.galleryFrame}>
              <Image
                src={photo.dataUrl}
                alt={photo.altText}
                fill
                sizes="(max-width: 1024px) 50vw, 320px"
                className={styles.galleryImage}
              />
            </div>
            <figcaption className={styles.galleryCaption}>
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
