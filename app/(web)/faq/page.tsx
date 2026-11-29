import type { Metadata } from "next";
import FaqBrowser from "@/components/clients-page/faq/FaqBrowser";
import FaqContactBanner from "@/components/clients-page/faq/FaqContactBanner";
import { FAQ_PATH, parseFaqAudience } from "@/lib/constants/faq";
import { getFaqs } from "@/lib/data/faqs";
import { buildFaqSchema } from "@/lib/utils/faq-schema";

interface FaqPageProps {
  searchParams: Promise<{
    audience?: string | string[];
    category?: string | string[];
    q?: string | string[];
  }>;
}

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

const DESCRIPTION =
  "Answers to common questions from job seekers and employers about using Broadway Jobs.";

export async function generateMetadata({
  searchParams,
}: FaqPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: "Frequently Asked Questions",
    description: DESCRIPTION,
    alternates: { canonical: FAQ_PATH },
    // A typed search is a thin duplicate of the page, so keep it out of search engines.
    robots: first(q)?.trim() ? { index: false, follow: true } : undefined,
  };
}

export default async function FaqPage({ searchParams }: FaqPageProps) {
  const params = await searchParams;
  const audience = parseFaqAudience(first(params.audience));
  const data = await getFaqs();

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: buildFaqSchema(data[audience].items),
        }}
      />

      <section className="bg-blue-50 px-4 py-10 text-center">
        <h1 className="text-xl font-semibold font-manrope text-text-heading">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-sm font-regular font-inter text-text-secondary-color">
          Have questions? We&apos;re here to help you out.
        </p>
      </section>

      {/* key: a new ?audience= or ?category= from a link remounts the browser. */}
      <FaqBrowser
        key={`${audience}|${first(params.category) ?? ""}|${first(params.q) ?? ""}`}
        data={data}
        initialAudience={audience}
        initialCategory={first(params.category) ?? ""}
        initialQuery={first(params.q) ?? ""}
      />

      <FaqContactBanner />
    </main>
  );
}
