import { env } from "@/lib/config/env";

export function mediaUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) return path;
  return `${env.API_URL}/${path.replace(/^\/+/, "")}`;
}
