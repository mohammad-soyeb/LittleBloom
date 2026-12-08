import React from "react";
import { Link } from "react-router-dom";
import { BloomMark, Icon } from "../components/UI.jsx";

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <BloomMark large />
      <p className="eyebrow">A LITTLE WRONG TURN</p>
      <h1 id="page-title" tabIndex={-1}>
        Let’s find your way back.
      </h1>
      <p>This page or learning activity isn’t available.</p>
      <div>
        <Link className="button primary" to="/">
          Parent dashboard
          <Icon name="arrow" size={17} />
        </Link>
        <Link className="button secondary" to="/learn">
          Learning adventures
        </Link>
      </div>
    </section>
  );
}
