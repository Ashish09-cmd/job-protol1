"use client";

import { useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@iconify/react";
import { FAQ_AUDIENCES } from "@/lib/constants/faq";
import type { FaqAudience, FaqData } from "@/lib/types/faq";
import { countInCategory, filterFaqs } from "@/lib/utils/faq";
import FaqAccordionItem from "./FaqAccordionItem";

interface FaqBrowserProps {
  data: FaqData;
  initialAudience: FaqAudience;
  initialCategory: string;
  initialQuery: string;
}

export default function FaqBrowser({
  data,
  initialAudience,
  initialCategory,
  initialQuery,
}: FaqBrowserProps) {
  const uid = useId();
  const searchId = `${uid}-search`;
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [audience, setAudience] = useState(initialAudience);
  const [categoryId, setCategoryId] = useState(() =>
    data[initialAudience].categories.some((c) => c.id === initialCategory)
      ? initialCategory
      : (data[initialAudience].categories[0]?.id ?? ""),
  );
  const [query, setQuery] = useState(initialQuery);
  const [openId, setOpenId] = useState<string | null>(() => {
    if (initialQuery.trim()) return null;
    const group = data[initialAudience];
    const first = group.categories.some((c) => c.id === initialCategory)
      ? initialCategory
      : (group.categories[0]?.id ?? "");
    return filterFaqs(group.items, first, "")[0]?.id ?? null;
  });

  const group = data[audience];
  const isSearching = query.trim() !== "";
  const visible = useMemo(
    () => filterFaqs(group.items, categoryId, query),
    [group.items, categoryId, query],
  );
  const selectedCount = countInCategory(group.items, categoryId);

  // Keep the choices in the URL so the link can be shared. Browser Back does
  // not step through them (replaceState).
  const syncUrl = (next: {
    audience: FaqAudience;
    categoryId: string;
    query: string;
  }) => {
    const url = new URL(window.location.href);
    const setParam = (key: string, value: string) => {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    };
    const firstCategory = data[next.audience].categories[0]?.id;
    setParam("audience", next.audience === "jobseeker" ? "" : next.audience);
    setParam(
      "category",
      next.categoryId === firstCategory ? "" : next.categoryId,
    );
    setParam("q", next.query.trim());
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  };

  const openFirstOf = (id: string, audienceId: FaqAudience = audience) =>
    filterFaqs(data[audienceId].items, id, "")[0]?.id ?? null;

  const changeAudience = (next: FaqAudience) => {
    const first = data[next].categories[0]?.id ?? "";
    setAudience(next);
    setCategoryId(first);
    setQuery("");
    setOpenId(openFirstOf(first, next));
    syncUrl({ audience: next, categoryId: first, query: "" });
  };

  const selectCategory = (id: string) => {
    setCategoryId(id);
    setQuery("");
    setOpenId(openFirstOf(id));
    syncUrl({ audience, categoryId: id, query: "" });
  };

  const changeQuery = (value: string) => {
    setQuery(value);
    setOpenId(value.trim() ? null : openFirstOf(categoryId));
    syncUrl({ audience, categoryId, query: value });
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = FAQ_AUDIENCES.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % total;
        break;
      case "ArrowLeft":
        next = (index - 1 + total) % total;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = total - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    tabRefs.current[next]?.focus();
    changeAudience(FAQ_AUDIENCES[next].id);
  };

  return (
    <>
      <div className="border-b border-subtext-gray2/30">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div role="tablist" aria-label="Who are you?" className="flex gap-10">
            {FAQ_AUDIENCES.map((tab, index) => {
              const isSelected = tab.id === audience;
              return (
                <button
                  key={tab.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls={`${uid}-panel`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => changeAudience(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`-mb-px cursor-pointer border-b-2 px-4 py-4 text-sm font-manrope transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-blue ${
                    isSelected
                      ? "border-primary-blue font-semibold text-primary-blue"
                      : "border-transparent font-medium text-text-heading hover:text-primary-blue"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${audience}`}
        className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-x-16"
      >
        <div className="flex flex-col gap-6">
          <h2 className="text-sm font-medium uppercase tracking-widest font-manrope text-subtext-primary-color">
            Question Categories
          </h2>
          <ul
            role="list"
            aria-label="Question categories"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:rounded-2xl lg:bg-white lg:p-4 lg:shadow-md"
          >
            {group.categories.map((category) => {
              const isSelected = !isSearching && category.id === categoryId;
              return (
                <li key={category.id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectCategory(category.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-xs font-regular font-inter transition-colors motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue ${
                      isSelected
                        ? "bg-blue-50 text-primary-blue"
                        : "text-subtext-light hover:bg-separator3"
                    }`}
                  >
                    {category.label}
                    {isSelected && (
                      <span
                        aria-label={`${selectedCount} questions`}
                        className="flex size-6 items-center justify-center rounded-full bg-primary-blue text-vxs font-medium text-white"
                      >
                        {selectedCount}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <div className="relative w-full lg:ml-auto lg:max-w-sm">
            <label htmlFor={searchId} className="sr-only">
              Search questions
            </label>
            <input
              id={searchId}
              type="search"
              value={query}
              placeholder="Search your queries here….."
              autoComplete="off"
              onChange={(event) => changeQuery(event.target.value)}
              className="h-11 w-full rounded-lg border border-subtext-gray2/30 bg-white pl-4 pr-11 text-xs font-regular font-inter text-text-heading placeholder:text-subtext-gray1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
            />
            <Icon
              icon="mdi:magnify"
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xl text-subtext-light"
            />
          </div>

          {isSearching && (
            <p className="text-vxs font-regular font-inter text-subtext-light">
              {visible.length} {visible.length === 1 ? "result" : "results"} for
              &quot;{query.trim()}&quot; in all categories.
            </p>
          )}

          {visible.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-subtext-gray2/30 px-4 py-12 text-center">
              <p className="text-sm font-medium font-manrope text-text-heading">
                {isSearching
                  ? "No questions match your search."
                  : "No questions in this category yet."}
              </p>
              {isSearching && (
                <button
                  type="button"
                  onClick={() => changeQuery("")}
                  className="cursor-pointer rounded-sm text-xs font-medium font-inter text-primary-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-blue"
                >
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <ul role="list" className="flex flex-col gap-3">
              {visible.map((entry) => (
                <FaqAccordionItem
                  key={entry.id}
                  id={`${uid}-${entry.id}`}
                  question={entry.question}
                  answer={entry.answer}
                  isOpen={openId === entry.id}
                  onToggle={() =>
                    setOpenId((current) =>
                      current === entry.id ? null : entry.id,
                    )
                  }
                />
              ))}
            </ul>
          )}

          <p role="status" className="sr-only">
            {`${visible.length} ${visible.length === 1 ? "question" : "questions"} shown.`}
          </p>
        </div>
      </div>
    </>
  );
}

