import React from "react";
import { useNavigate } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { Icon, SubjectArt } from "./UI.jsx";

export default function SuggestedPractice() {
  const { state, recommended } = useLearning();
  const navigate = useNavigate();
  const practice = (skillId) => navigate(`/practice/${skillId}`);
  return (
    <section id="insights" className="panel practice-insights">
      <div className="insight-icon">
        <Icon name="bulb" size={22} />
      </div>
      <p className="eyebrow">A GENTLE NUDGE</p>
      <h2>
        {recommended.sufficient && recommended.accuracy < 70
          ? "A little practice, a little more confidence."
          : "Keep that curiosity growing."}
      </h2>
      <p>
        {recommended.sufficient ? (
          <>
            {state.child.name} is{" "}
            {recommended.accuracy < 70
              ? "still finding their feet with"
              : "ready for another little adventure in"}{" "}
            <strong>{recommended.name.toLowerCase()}</strong>. A playful
            practice is a lovely next step.
          </>
        ) : (
          "A few more practice sessions will help us understand what to suggest next."
        )}
      </p>
      <div className="recommended-activity">
        <SubjectArt skill={recommended} small />
        <div>
          <strong>
            {recommended.id === "numbers"
              ? "Count the little dots"
              : recommended.id === "letters"
                ? "Meet your letter friends"
                : "Find the happy shapes"}
          </strong>
          <span>
            3 playful questions<span className="middle-dot">·</span>At their own
            pace
          </span>
        </div>
      </div>
      <button
        className="button primary full-width"
        onClick={() => practice(recommended.id)}
      >
        Let’s practice
        <Icon name="arrow" size={17} />
      </button>
      <span className="gentle-note">
        <Icon name="heart" size={13} />
        Encouragement, every step of the way.
      </span>
    </section>
  );
}
