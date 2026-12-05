import React from "react";
import { Link } from "react-router-dom";
import { BloomMark } from "./UI.jsx";

export default function AppFooter() {
  return (
    <footer className="page-footer">
      <span>
        <BloomMark />
        Made for little minds. And the people who love them.
      </span>
      <span>
        Your learning journal<span className="middle-dot">·</span>Changes stay on this
        device<span className="middle-dot">·</span>
        <Link to="/help">Help</Link>
      </span>
    </footer>
  );
}
