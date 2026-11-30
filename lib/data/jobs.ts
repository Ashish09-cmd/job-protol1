import { toJob } from "@/lib/api/mappers/job-mappers";
import type { Job } from "@/lib/types/job";
import { fetchJobs } from "../api/job";

/** Latest published jobs. The backend allows at most 50 per request. */
export async function getJobs(): Promise<Job[]> {
  const res = await fetchJobs({ limit: 50, sort: "newest" });
  return res.data.map(toJob);
}
