import React from "react";

const Header: React.FC = () => (
  <div className="header">
    <div className="brand">
      <div className="logo">GH</div>
      <div>
        <h3 className="h1">GitHub Repository Search</h3>
        <div className="small">
          Search repositories using GitHub's public Search API
        </div>
      </div>
    </div>
  </div>
);

export default Header;
