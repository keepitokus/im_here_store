import Link from "next/link";
import styles from "./ChooseGiftLink.module.css";

export function ChooseGiftLink() {
  return (
    <Link href="/catalog" className={styles.link}>
      Выбрать подарок
    </Link>
  );
}
