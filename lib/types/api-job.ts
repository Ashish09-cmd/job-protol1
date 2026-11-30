export interface ApiIndustry {
  id: string;
  name: string;
  slug: string;
}

export interface ApiJobListItem {
  id: string;
  title: string;
  slug: string;
  employment_type:
    | "full_time"
    | "part_time"
    | "internship"
    | "contract"
    | "freelance";
  job_level: "entry" | "mid" | "senior" | "top";
  education_level: string | null;
  summary: string | null;
  vacancies: number;
  salary_min: number | null;
  salary_max: number | null;
  salary_negotiable: boolean;
  deadline: string | null;
  published_at: string | null;
  company: {
    id: string;
    name: string;
    slug: string;
    logo_path: string | null;
    industry: ApiIndustry | null;
  } | null;
  category: { id: string; name: string } | null;
  district: { id: string; name: string } | null;
  skills: { id: string; name: string }[];
}

export interface ApiJobDetail extends ApiJobListItem {
  description: string;
  responsibilities: string | null;
  requirements: string | null;
  company:
    | (NonNullable<ApiJobListItem["company"]> & {
        website: string | null;
        description: string | null;
        jobs_count: number;
      })
    | null;
  similar_roles: { slug: string; title: string; company_name: string }[];
}

export interface ApiFilters {
  categories: {
    id: string;
    name: string;
    children: { id: string; name: string }[];
  }[];
  districts: { id: string; name: string }[];
  industries: { id: string; name: string }[];
  skills: { id: string; name: string }[];
  employment_types: { value: string; label: string }[];
  job_levels: { value: string; label: string }[];
}
