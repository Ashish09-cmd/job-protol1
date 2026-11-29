import type { FaqItem } from "@/lib/types/faq";

const normalize = (text: string) =>
  text.toLowerCase().replace(/\s+/g, " ").trim();

/**
 * With a search, every typed word must appear in the question or answer, in
 * any category. Without one, only the chosen category is shown.
 */
export function filterFaqs(
  items: readonly FaqItem[],
  categoryId: string,
  query: string,
): FaqItem[] {
  const words = normalize(query).split(" ").filter(Boolean);
  if (words.length === 0) {
    return items.filter((entry) => entry.categoryId === categoryId);
  }
  return items.filter((entry) => {
    const text = normalize(`${entry.question} ${entry.answer}`);
    return words.every((word) => text.includes(word));
  });
}

export const countInCategory = (
  items: readonly FaqItem[],
  categoryId: string,
): number => items.filter((entry) => entry.categoryId === categoryId).length;

export const splitParagraphs = (answer: string): string[] =>
  answer
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
