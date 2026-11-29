import type { FaqItem } from "@/lib/types/faq";

/** Schema.org FAQPage as a JSON string that is safe inside a <script> tag. */
export function buildFaqSchema(items: readonly FaqItem[]): string {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
