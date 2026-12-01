import { BookTimeline } from "@/components/book-timeline";
import { toTimelineEvents } from "@/lib/timeline-view";
import { DemoBookCollage } from "./DemoBookCollage";
import { DemoBookCover } from "./DemoBookCover";
import { DemoBookFinale } from "./DemoBookFinale";
import { DemoBookHeader } from "./DemoBookHeader";
import { DemoBookLetter } from "./DemoBookLetter";
import { DemoBookOpening } from "./DemoBookOpening";
import { DemoBookOtherEditions } from "./DemoBookOtherEditions";
import { DemoBookPanorama } from "./DemoBookPanorama";
import { DemoBookStory } from "./DemoBookStory";
import type { DemoBookProps, SpreadProps } from "./DemoBook.types";
import styles from "./DemoBook.module.css";

function Spread({ label, children }: SpreadProps) {
  return (
    <section aria-label={label} className={`paper-shadow ${styles.spread}`}>
      {children}
    </section>
  );
}

export function DemoBook({ sample, wash, ...edition }: DemoBookProps) {
  const { content, photos, disclaimer } = sample;
  const [
    coverPhoto,
    openingPhoto = coverPhoto,
    panoramaPhoto = coverPhoto,
    storyPhoto = openingPhoto,
    letterPhoto = panoramaPhoto,
    finalePhoto = coverPhoto,
  ] = photos;

  return (
    <div className={`layout-container ${styles.container}`}>
      <DemoBookHeader slug={edition.slug} title={edition.title} />

      <div className={styles.spreads}>
        <Spread label="Обложка">
          <DemoBookCover content={content} photo={coverPhoto} wash={wash} />
        </Spread>
        <Spread label="Вступление">
          <DemoBookOpening content={content} photo={openingPhoto} wash={wash} />
        </Spread>
        <Spread label="Панорамный кадр">
          <DemoBookPanorama photo={panoramaPhoto} />
        </Spread>
        <Spread label="История и фото">
          <DemoBookStory content={content} photo={storyPhoto} wash={wash} />
        </Spread>
        <Spread label="Фотоколлаж">
          <DemoBookCollage photos={photos} />
        </Spread>
        <Spread label="Хронология">
          <BookTimeline
            events={toTimelineEvents(content.timeline, photos, { pairByIndex: true })}
            washClassName={wash}
            footnote="В редакторе можно указывать как точные даты, так и тёплые свободные формулировки («Той самой осенью»)."
          />
        </Spread>
        <Spread label="Личное письмо">
          <DemoBookLetter content={content} photo={letterPhoto} wash={wash} />
        </Spread>
        <Spread label="Финал">
          <DemoBookFinale {...edition} photo={finalePhoto} disclaimer={disclaimer} wash={wash} />
        </Spread>
      </div>
      <DemoBookOtherEditions slug={edition.slug} />
    </div>
  );
}
