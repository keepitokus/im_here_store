import Link from "next/link";
import type { HeaderProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

export function DemoBookHeader({ slug, title }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.headerLabel}>Пример книги</p>
        <h1 className={styles.heading}>{title}</h1>
      </div>
      <Link href={`/demo/about/${slug}`} className={styles.aboutLink}>
        О подарке
      </Link>
    </header>
  );
}
