import type { ReactNode } from "react";
import styles from "./layout.module.css";

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.scope}>
      <noscript><span className={styles.noScript} hidden /></noscript>
      {children}
    </div>
  );
}
