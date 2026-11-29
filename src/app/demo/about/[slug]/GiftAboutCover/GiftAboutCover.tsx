import Image from "next/image";
import type { GiftAboutCoverProps } from "./GiftAboutCover.types";
import styles from "./GiftAboutCover.module.css";

export function GiftAboutCover({ image, alt, title }: GiftAboutCoverProps) {
  return (
    <figure className={"paper-shadow " + styles.cover}>
      <div className={styles.photo}>
        <Image
          src={image}
          alt={alt}
          fill
          preload
          sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 550px"
          className={styles.image}
        />
      </div>
      <figcaption className={styles.caption}>Пример книги «{title}»</figcaption>
    </figure>
  );
}
