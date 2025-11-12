import React from "react";

type Props = {
  query: string;
  onQueryChange: (q: string) => void;
  perPage: number;
  onPerPageChange: (n: number) => void;
  token: string;
  onTokenChange: (t: string) => void;
};

const SearchControls: React.FC<Props> = ({
  query,
  onQueryChange,
  perPage,
  onPerPageChange,
  token,
  onTokenChange,
}) => {
  return (
    <div
      style={{
        marginTop: 12,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          className="input"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search repositories (e.g. react, angular, tailwind)"
          aria-label="Search repositories"
        />

        <select
          className="input"
          value={perPage}
          onChange={(e) => onPerPageChange(Number(e.target.value))}
        >
          <option value={5}>5 / page</option>
          <option value={10}>10 / page</option>
          <option value={20}>20 / page</option>
          <option value={30}>30 / page</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input
          className="token-input"
          value={token}
          onChange={(e) => onTokenChange(e.target.value.trim())}
          placeholder="Optional: GitHub Personal Access Token (improves rate limits)"
          aria-label="GitHub token"
        />
        <div className="small">
          Token is stored only in memory for the lifetime of this page.
        </div>
      </div>
    </div>
  );
};

export default SearchControls;
