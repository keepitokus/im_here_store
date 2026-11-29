"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { selectDemoEdition } from "@/lib/demo-choices";
import type { DemoChoicesProps } from "./DemoChoices.types";
import styles from "./DemoChoices.module.css";

export function DemoChoices({ choices }: DemoChoicesProps) {
  const slug = selectDemoEdition(useSearchParams().get("edition"));
  const choice = choices[slug];
  const cards = [
    {
      title: "О подарке",
      text: choice.description,
      action: "Подробнее о подарке",
      image: choice.photo,
      href: `/demo/about/${slug}`,
    },
    {
      title: "Демонстрация книги",
      text: "Пролистайте готовую книгу. Рассмотрите фотографии, прочитайте главы и откройте письмо в конце",
      action: "Пролистать пример",
      image: choice.cover,
      href: `/demo/demo-book/${slug}`,
    },
  ];
  return (
    <>
      <h1 className={styles.title}>{choice.title}</h1>
      <div className={styles.cards}>
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            aria-label={card.action}
            className={styles.card}
          >
            <div className={styles.photo}>
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 1240px) 560px, (min-width: 768px) 50vw, 100vw"
                className={styles.image}
              />
            </div>
            <div className={styles.content}>
              <div className={styles.summary}>
                <h2 className={`${styles.cardTitle} ${choice.accent}`}>{card.title}</h2>
                <p className={styles.description}>{card.text}</p>
              </div>
              <span className={styles.action}>{card.action}</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
