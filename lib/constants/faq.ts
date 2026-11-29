import type { FaqAudience } from "@/lib/types/faq";

export const FAQ_PATH = "/faq";
// TODO: the contact page does not exist yet.
export const CONTACT_PATH = "/contact";

export const FAQ_AUDIENCES: readonly { id: FaqAudience; label: string }[] = [
  { id: "jobseeker", label: "Jobseeker" },
  { id: "employer", label: "Employers" },
];

/** Turns an ?audience= value into a valid audience. Unknown values mean "jobseeker". */
export function parseFaqAudience(
  value: string | null | undefined,
): FaqAudience {
  return FAQ_AUDIENCES.find((item) => item.id === value)?.id ?? "jobseeker";
}
