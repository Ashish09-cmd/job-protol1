import type { ApiJobDetail, ApiJobListItem } from "@/lib/types/api-job";
import type { Job, JobType } from "@/lib/types/job";
import type { JobDetail } from "@/lib/types/job-detail";
import { mediaUrl } from "@/lib/utils/media";
import {
  EMPLOYMENT_LABEL,
  EMPLOYMENT_TO_FILTER_ID,
  LEVEL_LABEL,
  LEVEL_TO_FILTER_ID,
} from "./job-maps";

const MS_PER_DAY = 86_400_000;

function daysLeft(deadline: string | null): number {
  // TODO: jobs without a deadline show "30 days left" for now
  if (!deadline) return 30;
  return Math.max(
    0,
    Math.ceil((new Date(deadline).getTime() - Date.now()) / MS_PER_DAY),
  );
}

/** One line per item: "a\nb" -> ["a", "b"] */
function lines(text: string | null): string[] {
  return (text ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatSalary(job: ApiJobListItem): string {
  if (job.salary_negotiable) return "Negotiable";
  const money = (n: number) => `NPR ${n.toLocaleString("en-US")}`;
  if (job.salary_min && job.salary_max)
    return `${money(job.salary_min)} - ${money(job.salary_max)}`;
  if (job.salary_min) return `From ${money(job.salary_min)}`;
  if (job.salary_max) return `Up to ${money(job.salary_max)}`;
  return "Negotiable";
}

/** API list item -> the `Job` type used by JobCard, tabs, filters and sorting. */
export function toJob(api: ApiJobListItem): Job {
  const isInternship = api.employment_type === "internship";
  const type: JobType = isInternship ? "internship" : "job";

  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    type,
    daysLeft: daysLeft(api.deadline),
    company: {
      name: api.company?.name ?? "Unknown company",
      slug: api.company?.slug ?? "",
      logo: mediaUrl(api.company?.logo_path) ?? undefined,
    },
    level: isInternship ? "internship" : LEVEL_TO_FILTER_ID[api.job_level],
    employmentType: EMPLOYMENT_TO_FILTER_ID[api.employment_type],
    education: api.education_level ?? "",
    industry: api.company?.industry?.slug ?? "",
    postedAt: api.published_at ?? new Date(0).toISOString(),
  };
}

/** API job detail -> the `JobDetail` type used by the job details page. */
export function toJobDetail(api: ApiJobDetail): JobDetail {
  const description = lines(api.description);

  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    company: {
      name: api.company?.name ?? "Unknown company",
      slug: api.company?.slug ?? "",
      logo: mediaUrl(api.company?.logo_path) ?? undefined,
      website: api.company?.website ?? undefined,
      industry: api.company?.industry?.name ?? "",
      pastJobs: api.company?.jobs_count,
      // banner, foundedYear and organizationSize are not in the backend yet
    },
    location: api.district?.name ?? "Nepal",
    publishedOn: api.published_at ?? "",
    applyBefore: api.deadline ?? "",
    category: api.category?.name ?? "",
    employmentType: EMPLOYMENT_LABEL[api.employment_type],
    level: LEVEL_LABEL[api.job_level],
    salary: formatSalary(api),
    description: description.length ? description : [api.title],
    sections: [
      { title: "Key Responsibilities", items: lines(api.responsibilities) },
      { title: "Requirements", items: lines(api.requirements) },
    ].filter((section) => section.items.length > 0),
    skills: api.skills.map((skill) => skill.name),
    similarRoles: api.similar_roles.map((role) => ({
      slug: role.slug,
      title: role.title,
      companyName: role.company_name,
    })),
  };
}
