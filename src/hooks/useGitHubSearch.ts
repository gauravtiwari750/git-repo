import { useEffect, useRef, useState } from "react";

export type RepoOwner = {
  login: string;
  avatar_url: string;
  html_url: string;
};

export type Repo = {
  id: number;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  owner: RepoOwner;
};

export type SearchResult = {
  total_count: number;
  incomplete_results: boolean;
  items: Repo[];
};

export function useGitHubSearch(
  query: string,
  page: number,
  perPage: number,
  token?: string
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SearchResult | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query) {
      setResult(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const q = encodeURIComponent(query) + "+in:readme+in:name";
        const url = `https://api.github.com/search/repositories?q=${q}&per_page=${perPage}&page=${page}`;
        const headers: Record<string, string> = {
          Accept: "application/vnd.github+json",
        };
        if (token) headers["Authorization"] = `token ${token}`;

        const resp = await fetch(url, { headers, signal: controller.signal });

        if (resp.status === 401) throw new Error("Unauthorized: invalid token");
        if (resp.status === 403) {
          const rate = resp.headers.get("X-RateLimit-Remaining");
          const reset = resp.headers.get("X-RateLimit-Reset");
          const msg =
            rate === "0"
              ? `Rate limit exceeded. Provide a token or wait until reset (epoch ${reset}).`
              : `Forbidden (403)`;
          throw new Error(msg);
        }

        if (!resp.ok) {
          const body = await resp.text();
          throw new Error(`Request failed: ${resp.status} ${body}`);
        }

        const json = (await resp.json()) as SearchResult;
        setResult(json);
      } catch (err: any) {
        if (err.name === "AbortError") return;
        setError(err.message ?? "Unknown error");
        setResult(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [query, page, perPage, token]);

  return { loading, error, result } as const;
}
