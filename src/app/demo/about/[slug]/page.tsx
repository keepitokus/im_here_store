import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader, SiteFooter } from "@/components/site-layout";
import { getProductBySlug, PRODUCT_SLUGS } from "@/lib/catalog";
import { DEMO_SAMPLE_BOOKS } from "@/lib/demo-books";
import { LANDINGS, SHOW_MOTHERS_DAY_BANNER } from "@/lib/landing";
import { formatRublesFromKopecks } from "@/lib/utils";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { GiftAboutCover } from "./GiftAboutCover/GiftAboutCover";

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Подарок не найден" };
  const sample = DEMO_SAMPLE_BOOKS[product.slug];
  return {
    title: `${product.title} — ${formatRublesFromKopecks(product.initialPriceKopecks)}`,
    description: product.seoDescription,
    openGraph: {
      title: LANDINGS[product.slug].hero,
      description: product.seoDescription,
      images: [sample.coverImage],
    },
  };
}

export default async function GiftProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const page = LANDINGS[product.slug];
  const sample = DEMO_SAMPLE_BOOKS[product.slug];

  const price = formatRublesFromKopecks(product.initialPriceKopecks);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. HERO ПРОДУКТОВОГО ЛЕНДИНГА */}
        <section className={`${page.wash} border-b border-[#DFD2C0] py-12 sm:py-16 lg:py-20`}>
          <div className="layout-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold ${page.ink}`}>
                  {page.eyebrow}
                </span>
                {product.slug === "mother-thanks" && SHOW_MOTHERS_DAY_BANNER && (
                  <span className="rounded-full bg-[#1F3042] px-3.5 py-1 text-xs sm:text-[13px] font-medium text-[#F7F2E9]">
                    Ко Дню матери — 29 ноября
                  </span>
                )}
              </div>

              <h1 className="font-serif text-[36px] leading-[1.05] text-[#1F3042] sm:text-5xl xl:text-[58px]">
                {page.hero}
              </h1>

              <p className="text-base sm:text-lg leading-[1.6] text-[#2F3E4E]">
                {page.lead}
              </p>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Link
                  href={`/create/${product.slug}`}
                  className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-base font-medium text-[#F7F2E9] shadow-xs sm:px-7 ${page.accent}`}
                >
                  <span>Создать книгу</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex shrink-0 flex-col items-center">
                  <span className="text-sm text-[#3E4C5C]">Цена издания</span>
                  <span className="whitespace-nowrap font-serif text-3xl font-semibold text-[#1F3042] sm:text-4xl">
                    {price}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <GiftAboutCover
                image={sample.coverImage}
                alt={sample.coverImageAlt}
                title={sample.content.coverTitle}
              />
            </div>
          </div>
        </section>

        {/* 2. ЧТО БУДЕТ ВНУТРИ И ПРИМЕРЫ РАЗВОРОТОВ */}
        <section className="border-b border-[#DFD2C0] bg-[#EFE7DA]/65 py-14 sm:py-20">
          <div className="layout-container grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#7A6855]">
                Структура издания
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1F3042]">
                Что будет внутри вашей книги
              </h2>
              <ul className="space-y-3 pt-1">
                {page.inside.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-[#D8CBB8] bg-[#FFFDF8] p-4 text-base text-[#1F3042]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#4D6256] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-2">
                <Link
                  href={`/demo/demo-book/${product.slug}`}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#1F3042] bg-[#FFFDF8] px-6 text-base font-medium text-[#1F3042] hover:bg-[#F7F2E9] sm:w-auto"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Посмотреть пример</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#7A6855]">
                Фрагменты текста и глав из примера
              </p>
              {page.spreads.map((spread, i) => {
                const spreadPhoto = sample.photos[(i + 1) % sample.photos.length];
                return (
                  <article
                    key={spread.title}
                    className={`overflow-hidden rounded-3xl border border-[#D8CBB8] ${page.wash} grid grid-cols-1 sm:grid-cols-12`}
                  >
                    <div className="relative min-h-[200px] sm:col-span-5">
                      <Image
                        src={spreadPhoto.dataUrl}
                        alt={spreadPhoto.altText}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, 260px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-7 sm:col-span-7 flex flex-col justify-center space-y-2">
                      <p className={`text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] ${page.ink}`}>
                        {spread.kicker}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#1F3042]">
                        {spread.title}
                      </h3>
                      <p className="text-base leading-relaxed text-[#2F3E4E]">
                        {spread.text}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. FAQ И ФИНАЛЬНЫЙ ПРИЗЫВ */}
        <section className="py-14 sm:py-20">
          <div className="layout-container">
            <div className="mx-auto max-w-4xl space-y-8">
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1F3042]">
                Вопросы перед созданием
              </h2>
              <div className="space-y-4">
                {page.faq.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-3xl border border-[#D8CBB8] bg-[#FFFDF8] p-6 sm:p-7"
                  >
                    <h3 className="font-serif text-2xl text-[#1F3042]">{item.q}</h3>
                    <p className="mt-2 text-base leading-relaxed text-[#2F3E4E]">
                      {item.a}
                    </p>
                  </div>
                ))}
                <div className="rounded-3xl border border-[#D8CBB8] bg-[#FAF6EE] p-6 text-sm sm:text-base leading-relaxed text-[#3E4C5C]">
                  {product.hostingPolicyNote}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <Link
                  href={`/create/${product.slug}`}
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-center text-base font-medium leading-tight text-[#F7F2E9] sm:w-auto sm:px-7 ${page.accent}`}
                >
                  <span>
                    {page.cta} · {price}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
                <Link
                  href={`/demo/demo-book/${product.slug}`}
                  className="inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full border border-[#1F3042] bg-[#FFFDF8] px-6 text-base font-medium text-[#1F3042] sm:w-auto"
                >
                  Посмотреть пример
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
