import React from "react";
import PageHeading from "../components/PageHeading.jsx";
import { Icon } from "../components/UI.jsx";

export default function HelpPage() {
  return (
    <>
      <PageHeading
        title="A little guide to LittleBloom"
        description="What the numbers mean, and how to find your way around."
        eyebrow="A LITTLE HELP"
      />
      <section className="panel help-page-panel">
        <div className="help-list">
          <div>
            <span className="stat-icon lilac">
              <Icon name="book" />
            </span>
            <p>
              <strong>Lessons explored</strong>Shows completed lessons across
              all time. The current preview begins with sample lesson progress.
            </p>
          </div>
          <div>
            <span className="stat-icon mint">
              <Icon name="chart" />
            </span>
            <p>
              <strong>Practice accuracy</strong>Correct first answers divided by
              all answered questions in the selected period. Larger sessions
              contribute more answers.
            </p>
          </div>
          <div>
            <span className="stat-icon peach">
              <Icon name="bulb" />
            </span>
            <p>
              <strong>Gentle suggestions</strong>We look for at least 10 answers
              across 2 completed sessions in a skill. Below 70% suggests extra
              practice; 70–84% shows growing confidence; 85% or more celebrates
              strong practice.
            </p>
          </div>
          <div>
            <span className="stat-icon butter">
              <Icon name="heart" />
            </span>
            <p>
              <strong>Made for encouragement</strong>These are learning
              suggestions, not a developmental assessment. Use “Start learning”
              to explore a preview and try a short practice.
            </p>
          </div>
        </div>
        <p className="quiet-note">
          This page uses sample data. Your edits and new practice results are
          stored only in this browser for now.
        </p>
      </section>
    </>
  );
}
