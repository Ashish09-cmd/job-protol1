export type FaqAudience = "jobseeker" | "employer";

export interface FaqCategory {
  id: string;
  label: string;
}

export interface FaqItem {
  id: string;
  categoryId: string;
  question: string;
  /** Plain text. A blank line starts a new paragraph. No HTML. */
  answer: string;
}

export interface FaqGroup {
  categories: FaqCategory[];
  items: FaqItem[];
}

export type FaqData = Record<FaqAudience, FaqGroup>;
