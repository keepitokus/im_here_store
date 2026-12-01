import Image from "next/image";
import Link from "next/link";
import { formatRublesFromKopecks } from "@/lib/utils";
import { BrandLogo } from "@/components/brand-logo";
import { Sparkles } from "lucide-react";
import type { FinaleProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookFinale({ slug, title, price, photo, disclaimer, accent, wash }: FinaleProps) {
  return (
    <div className={styles.coverSpread}>
      <div className={styles.coverPhoto}>
        <Image
          src={photo.dataUrl}
          alt={photo.altText}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className={styles.image}
        />
        <div className={styles.finaleGradient} />
        <div className={styles.finaleCaption}>
          <p className={styles.finaleKicker}>
            {photo.roleLabel}
          </p>
          <p className={styles.finalePhotoTitle}>
            {photo.caption}
          </p>
        </div>
      </div>

      <div
        className={`${styles.finalePanel} ${wash}`}
      >
        <div className={styles.finaleMeta}>
          <span className={styles.finaleBadge}>
            <Sparkles className={styles.finaleIcon} />
            Конец демонстрационного образца
          </span>
          <div>
            <BrandLogo size="footer" />
          </div>
        </div>

        <div className={styles.finaleBody}>
          <h3 className={styles.finaleTitle}>
            Создайте такую книгу со своими фотографиями и словами
          </h3>
          <p className={styles.finaleDescription}>
            Вы посмотрели вымышленный пример издания {title}. В редакторе вы
            сможете загрузить до 30 своих снимков, ответить на короткие
            вопросы и сразу увидеть готовый предпросмотр.
          </p>
          <div className={styles.finaleAction}>
            <Link
              href={`/create/${slug}`}
              className={`${styles.finaleButton} ${accent}`}
            >
              Начать книгу бесплатно
            </Link>
            <p className={styles.finaleDescription}>
              Черновик и предпросмотр бесплатны. Публикация — {formatRublesFromKopecks(price)}.
            </p>
          </div>
        </div>

        <p className={styles.disclaimer}>
          {disclaimer}
        </p>
      </div>
    </div>
  );
}
