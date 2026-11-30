import type {
  ApiFilters,
  ApiJobDetail,
  ApiJobListItem,
} from "@/lib/types/api-job";
import { ApiEnvelope, PaginatedEnvelope } from "../types/api";
import { apiFetch } from "./client";

export interface JobListParams {
  page?: number;
  limit?: number;
  q?: string;
  employment_type?: string;
  job_level?: string;
  education_level?: string;
  category?: string;
  district?: string;
  sort?: "newest" | "salary_high" | "deadline";
}

export function fetchJobs(params: JobListParams = {}) {
  return apiFetch<PaginatedEnvelope<ApiJobListItem>>("/public/jobs", {
    query: { ...params },
    next: { revalidate: 60 }, // cache for 60 seconds on the server
  });
}

export function fetchJobBySlug(slug: string) {
  return apiFetch<ApiEnvelope<ApiJobDetail>>(
    `/public/jobs/${encodeURIComponent(slug)}`,
    {
      next: { revalidate: 60 },
    },
  );
}

export function fetchFilters() {
  return apiFetch<ApiEnvelope<ApiFilters>>("/public/filters", {
    next: { revalidate: 300 },
  });
}
