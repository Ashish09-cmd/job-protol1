import { toJob } from "@/lib/api/mappers/job-mappers";
import type { Job } from "@/lib/types/job";
import { fetchJobs, JobListParams } from "../api/job";

/** Latest published jobs. The backend allows at most 50 per request. */
export async function getJobs(params: JobListParams = {}): Promise<Job[]> {
  const res = await fetchJobs({ limit: 50, sort: "newest", ...params });
  return res.data.map(toJob);
}

/** For pages that should still render if the API is down (returns [] on error). */
export async function getJobsSafe(params: JobListParams = {}): Promise<Job[]> {
  try {
    return await getJobs(params);
  } catch (error) {
    console.error("[getJobsSafe]", error);
    return [];
  }
}
