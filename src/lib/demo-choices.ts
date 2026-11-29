import { isValidProductSlug, type ProductSlug } from "@/lib/catalog";

export const DEMO_CHOICES: Record<ProductSlug, { description: string; photo: string }> = {
  "love-story": {
    description: "К годовщине или свадьбе. Посмотрите, как первое свидание, общие фотографии и признание складываются в книгу для двоих.",
    photo: "/images/books/love-2-first-date.webp",
  },
  "mother-thanks": {
    description: "Ко Дню матери или маминому дню рождения. Загляните на светлые страницы с семейными фотографиями, историями из детства и письмом маме.",
    photo: "/images/books/mom-2-childhood.webp",
  },
  "your-day": {
    description: "Ко дню рождения. Посмотрите, как выглядит книга с именем на обложке, общими приключениями в главах и поздравлением в конце.",
    photo: "/images/books/day-4-moments.webp",
  },
  "first-year": {
    description: "К первому дню рождения малыша. Посмотрите, как устроена хроника по месяцам — от первой фотографии до первых шагов и письма на будущее.",
    photo: "/images/books/baby-3-smile.webp",
  },
};

export function selectDemoEdition(value: string | null): ProductSlug {
  return value && isValidProductSlug(value) ? value : "love-story";
}
