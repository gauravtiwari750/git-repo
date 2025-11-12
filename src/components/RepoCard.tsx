import React from "react";
import type { Repo } from "../hooks/useGitHubSearch";

const RepoCard: React.FC<{ repo: Repo }> = ({ repo }) => (
  <article className="card" aria-labelledby={`repo-${repo.id}`}>
    <img
      className="avatar"
      src={repo.owner.avatar_url}
      alt={`${repo.owner.login} avatar`}
    />
    <div className="meta">
      <div className="row">
        <a
          id={`repo-${repo.id}`}
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="title"
        >
          {repo.full_name}
        </a>
        <div className="badge">{repo.language ?? "—"}</div>
      </div>
      <p style={{ margin: 0, color: "#333" }}>
        {repo.description ?? "No description"}
      </p>
      <div className="row" style={{ marginTop: 8 }}>
        <div className="small">⭐ {repo.stargazers_count.toLocaleString()}</div>
        <div className="small">🍴 {repo.forks_count.toLocaleString()}</div>
        <a
          className="small"
          href={repo.owner.html_url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {repo.owner.login}
        </a>
      </div>
    </div>
  </article>
);

export default RepoCard;
