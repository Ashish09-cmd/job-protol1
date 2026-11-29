import Link from "next/link";
import { Icon } from "@iconify/react";
import type { HelpCenterTopic } from "@/lib/constants/help-center";

export default function HelpCenterCard({ topic }: { topic: HelpCenterTopic }) {
  return (
    <li className="h-full">
      <Link
        href={topic.href}
        className="group flex h-full flex-col items-center gap-4 rounded-lg border border-subtext-gray2/30 bg-white p-6 text-center transition-shadow hover:shadow-md motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
      >
        <span
          aria-hidden="true"
          className="flex size-14 items-center justify-center rounded-xl bg-blue-50 text-2xl text-primary-blue"
        >
          <Icon icon={topic.icon} />
        </span>
        <h2 className="text-md font-semibold font-manrope text-text-heading">
          {topic.title}
        </h2>
        <p className="text-xs font-regular font-inter leading-6 text-text-secondary-color">
          {topic.description}
        </p>
        <span className="mt-auto inline-flex items-center gap-2 text-xs font-medium font-inter text-primary-blue group-hover:underline">
          Learn More
          <span className="sr-only"> about {topic.title}</span>
          <Icon icon="mdi:arrow-right" aria-hidden="true" />
        </span>
      </Link>
    </li>
  );
}
