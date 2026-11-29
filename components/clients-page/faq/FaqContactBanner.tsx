import Link from "next/link";
import { Icon } from "@iconify/react";
import { CONTACT_PATH } from "@/lib/constants/faq";

export default function FaqContactBanner() {
  return (
    <section aria-labelledby="faq-contact-title" className="bg-blue-50">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6">
        <h2
          id="faq-contact-title"
          className="text-lg-sm font-semibold font-manrope text-blue-700"
        >
          Still Have Questions?
        </h2>
        <p className="text-sm font-regular font-inter text-text-secondary-color">
          Can&apos;t find the answer you&apos;re looking for? Please contact our
          friendly support team if you are looking for assistance.
        </p>
        <Link
          href={CONTACT_PATH}
          className="inline-flex h-11 items-center gap-2 rounded-md bg-primary-blue px-6 text-xs font-medium font-manrope text-white transition-colors hover:bg-blue-600 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
        >
          Contact Us
          <Icon icon="mdi:arrow-right" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

