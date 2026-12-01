import Image from "next/image";
import type { PanoramaProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookPanorama({ photo }: PanoramaProps) {
  return (
    <figure className={styles.panorama}>
      <Image
        src={photo.dataUrl}
        alt={photo.altText}
        fill
        sizes="(max-width: 1024px) 100vw, 1024px"
        className={styles.image}
      />
      <div className={styles.panoramaGradient} />
      <figcaption className={styles.panoramaCaption}>{photo.caption}</figcaption>
    </figure>
  );
}
