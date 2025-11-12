import React from "react";

type Props = {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
  disabled?: boolean;
};

const Pagination: React.FC<Props> = ({
  page,
  totalPages,
  onPage,
  disabled = false,
}) => {
  const maxWindow = 9;
  const half = Math.floor(maxWindow / 2);
  let start = Math.max(1, page - half);
  let end = Math.min(totalPages, start + maxWindow - 1);
  if (end - start < maxWindow - 1) start = Math.max(1, end - (maxWindow - 1));

  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav className="pager" aria-label="Pagination">
      <button
        className="button"
        onClick={() => onPage(page - 1)}
        disabled={page <= 1 || disabled}
        aria-label="Previous page"
      >
        ← Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={`page-num ${p === page ? "active" : ""}`}
          onClick={() => onPage(p)}
          disabled={disabled}
          aria-current={p === page ? "page" : undefined}
        >
          {p}
        </button>
      ))}

      <button
        className="button"
        onClick={() => onPage(page + 1)}
        disabled={page >= totalPages || disabled}
        aria-label="Next page"
      >
        Next →
      </button>

      <div style={{ marginLeft: 12 }} className="small">
        {totalPages ? `Page ${page} / ${totalPages}` : "No pages."}
      </div>
    </nav>
  );
};

export default Pagination;
