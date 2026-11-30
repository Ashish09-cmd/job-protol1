import { cache } from "react";
import { ApiRequestError } from "@/lib/api/client";
import { toJobDetail } from "@/lib/api/mappers/job-mappers";
import type { JobDetail } from "@/lib/types/job-detail";
import { fetchJobBySlug } from "../api/job";

export const getJobBySlug = cache(
  async (slug: string): Promise<JobDetail | null> => {
    try {
      const res = await fetchJobBySlug(slug);
      return toJobDetail(res.data);
    } catch (error) {
      // console.error("[getJobBySlug]", slug, error); // temporary
      if (error instanceof ApiRequestError && error.status === 404) return null;
      throw error;
    }
  },
);
