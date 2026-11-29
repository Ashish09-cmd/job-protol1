import { FAQ_PATH } from "@/lib/constants/faq";

export const HELP_CENTER_PATH = "/help-center";
// TODO: these two pages do not exist yet, so their cards lead to a 404.
// Check the paths against your footer links.
export const PRIVACY_PATH = "/privacy-policy";
export const TERMS_PATH = "/terms-and-conditions";

export interface HelpCenterTopic {
  id: string;
  title: string;
  description: string;
  href: string;
  /** Iconify icon name */
  icon: string;
}

export const HELP_CENTER_TOPICS: readonly HelpCenterTopic[] = [
  {
    id: "faqs",
    title: "FAQs",
    description:
      "Read what students and our clients frequently ask, and the answers.",
    href: FAQ_PATH,
    icon: "mdi:message-text",
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    description:
      "We take privacy seriously, both yours and that of everyone who creates an account.",
    href: PRIVACY_PATH,
    icon: "mdi:lock",
  },
  {
    id: "terms",
    title: "Terms and Conditions",
    description:
      "Read what we offer as public data and which data is restricted from use.",
    href: TERMS_PATH,
    icon: "mdi:file-document-check-outline",
  },
];
