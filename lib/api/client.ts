import { env } from "@/lib/config/env";

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors?: { field: string; message: string }[],
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

type Query = Record<string, string | number | boolean | null | undefined>;

interface ApiOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  token?: string;
  query?: Query;
  timeoutMs?: number;
}

export async function apiFetch<T>(
  path: string,
  { body, token, query, timeoutMs = 15000, headers, ...init }: ApiOptions = {},
): Promise<T> {
  const url = new URL(path, env.API_URL);
  for (const [key, value] of Object.entries(query ?? {})) {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      ...init,
      signal: controller.signal,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    const json = await res.json().catch(() => null);

    if (!res.ok) {
      throw new ApiRequestError(
        json?.message ?? res.statusText ?? "Request failed",
        res.status,
        json?.errors,
      );
    }
    return json as T;
  } catch (err) {
    if (err instanceof ApiRequestError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiRequestError("Request timed out", 408);
    }
    throw new ApiRequestError("Network error. Please try again.", 0);
  } finally {
    clearTimeout(timer);
  }
}
