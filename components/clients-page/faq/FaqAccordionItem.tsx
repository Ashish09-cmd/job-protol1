import { Icon } from "@iconify/react";
import { splitParagraphs } from "@/lib/utils/faq";

interface FaqAccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FaqAccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <li className="border border-subtext-gray2/30 bg-white">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left text-xs font-regular font-inter text-text-heading focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary-blue"
        >
          {question}
          <Icon
            icon="mdi:chevron-down"
            aria-hidden="true"
            className={`shrink-0 text-lg transition-transform duration-200 motion-reduce:transition-none ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-3 px-4 pb-5 text-xs font-regular font-inter leading-6 text-subtext-light">
            {splitParagraphs(answer).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
