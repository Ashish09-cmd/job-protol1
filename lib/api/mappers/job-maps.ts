import type { ApiJobListItem } from "@/lib/types/api-job";

type Level = ApiJobListItem["job_level"];
type Employment = ApiJobListItem["employment_type"];

/** Backend value -> option id used by lib/constants/job-filters.ts */
export const LEVEL_TO_FILTER_ID: Record<Level, string> = {
  entry: "entry-level",
  mid: "mid-level",
  senior: "senior-level",
  top: "executive",
};

export const EMPLOYMENT_TO_FILTER_ID: Record<Employment, string> = {
  full_time: "full-time",
  part_time: "part-time",
  contract: "contract",
  internship: "traineeship",
  freelance: "contract", // the portal has no "freelance" option
};

/** Backend value -> text shown on the job details page */
export const LEVEL_LABEL: Record<Level, string> = {
  entry: "Entry-level",
  mid: "Mid-level",
  senior: "Senior-level",
  top: "Executive",
};

export const EMPLOYMENT_LABEL: Record<Employment, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
  internship: "Internship",
  contract: "Contract",
  freelance: "Freelance",
};
