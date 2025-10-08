// src/lib/api/http.ts
import { z } from "zod";

const DEFAULT_TIMEOUT_MS = 12000;

export class ApiError extends Error {
  status: number;
  body?: unknown;
  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

export type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean | null | undefined>;
  body?: unknown;
  next?: RequestInit["next"];
  cache?: RequestCache;
  signal?: AbortSignal;
  timeoutMs?: number;
};

function buildQuery(query?: RequestOptions["query"]) {
  if (!query) return "";
  const sp = new URLSearchParams();
  Object.entries(query).forEach(([k, v]) => {
    if (v !== undefined && v !== null) sp.set(k, String(v));
  });
  const s = sp.toString();
  return s ? `?${s}` : "";
}

// Prefer relative paths so it works both server/client under Next.js
export async function request<T>(
  path: string,
  {
    method = "GET",
    headers,
    query,
    body,
    next,
    cache,
    signal,
    timeoutMs = DEFAULT_TIMEOUT_MS,
  }: RequestOptions = {},
  outputSchema?: z.ZodSchema<T>
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const url = `${path}${buildQuery(query)}`;

  try {
    const res = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(headers || {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      next,
      cache,
      signal: signal ?? controller.signal,
    });

    const contentType = res.headers.get("content-type") || "";
    const isJson = contentType.includes("application/json");
    const payload = isJson ? await res.json() : await res.text();

    if (!res.ok) {
      throw new ApiError(`Request failed: ${res.status}`, res.status, payload);
    }

    if (outputSchema) {
      const parsed = outputSchema.safeParse(payload);
      if (!parsed.success) {
        throw new ApiError(
          "Invalid API response shape",
          res.status,
          parsed.error.flatten()
        );
      }
      return parsed.data;
    }

    return payload as T;
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("Request timeout", 408);
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
