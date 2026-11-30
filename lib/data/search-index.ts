import { getJobsSafe } from "@/lib/data/jobs";
import type { SearchIndexEntry } from "@/lib/types/search-suggestions";

/**
 * Everything the search suggestions can match: one entry per open job.
 * TODO: a dedicated backend suggestions endpoint would be lighter than
 * loading 50 jobs; the response is cached for 60 seconds in the meantime.
 */
export async function getSearchIndex(): Promise<SearchIndexEntry[]> {
  const jobs = await getJobsSafe();

  return jobs.map((job) => ({
    id: job.id,
    slug: job.slug,
    title: job.title,
    company: job.company.name,
    logoUrl: job.company.logo,
    employmentType: job.employmentType,
    level: job.level,
  }));
}
