import HelpCenterCard from "@/components/clients-page/help-center/HelpCenterCard";
import { HELP_CENTER_PATH, HELP_CENTER_TOPICS } from "@/lib/constants/help-center";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Help Center",
  description:
    "Find answers, read our privacy policy and terms, and get the help you need on Broadway Jobs.",
  alternates: { canonical: HELP_CENTER_PATH },
};

export default function HelpCenterPage() {
  return (
    <main id="main-content">
      <section className="bg-blue-50 px-4 py-10 text-center">
        <h1 className="text-xl font-semibold font-manrope text-text-heading">
          Welcome to <span className="text-primary-blue">Broadway Jobs</span>{" "}
          Help Center
        </h1>
        <p className="mt-3 text-sm font-regular font-inter text-text-secondary-color">
          Navigate our categories and find the right help you need.
        </p>
      </section>

      <section
        aria-label="Help topics"
        className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6"
      >
        <ul role="list" className="grid gap-6 md:grid-cols-3">
          {HELP_CENTER_TOPICS.map((topic) => (
            <HelpCenterCard key={topic.id} topic={topic} />
          ))}
        </ul>
      </section>
    </main>
  );
}
