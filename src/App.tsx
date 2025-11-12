import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchControls from "./components/SearchControls";
import RepoCard from "./components/RepoCard";
import Pagination from "./components/Pagination";
import { useGitHubSearch } from "./hooks/useGitHubSearch";

const DEFAULT_PER_PAGE = 10;
const MAX_TOTAL_RESULTS = 1000;

const App: React.FC = () => {
  const [query, setQuery] = useState<string>("react");
  const [debouncedQuery, setDebouncedQuery] = useState<string>(query);
  const [perPage, setPerPage] = useState<number>(DEFAULT_PER_PAGE);
  const [page, setPage] = useState<number>(1);
  const [token, setToken] = useState<string>("");

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim()), 450);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => setPage(1), [debouncedQuery, perPage]);

  const { loading, error, result } = useGitHubSearch(
    debouncedQuery,
    page,
    perPage,
    token || undefined
  );

  const totalPages = result
    ? Math.min(MAX_TOTAL_RESULTS, Math.ceil(result.total_count / perPage))
    : 0;

  const handlePage = (p: number) => {
    const next = Math.max(1, Math.min(totalPages || 1, p));
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="gh-container">
      <Header />

      <SearchControls
        query={query}
        onQueryChange={setQuery}
        perPage={perPage}
        onPerPageChange={setPerPage}
        token={token}
        onTokenChange={setToken}
      />

      <div className="summary">
        {loading && <span>Loading…</span>}
        {!loading && result && (
          <>
            <strong>{result.total_count.toLocaleString()}</strong> repositories
            found{result.incomplete_results ? " (incomplete)" : ""} — showing
            page {page} of {totalPages}
          </>
        )}
        {!loading && !result && !error && (
          <span>Enter a search term to begin.</span>
        )}
        {error && <div style={{ color: "#a33" }}>Error: {error}</div>}
      </div>

      <section className="result-list" aria-live="polite">
        {result?.items.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </section>

      <Pagination
        page={page}
        totalPages={totalPages}
        onPage={handlePage}
        disabled={loading}
      />

      <div className="footer">
        This demo uses GitHub's public Search API. Note: search results are
        capped and rate-limited. Provide a personal access token if you need
        higher limits.
      </div>
    </div>
  );
};

export default App;
