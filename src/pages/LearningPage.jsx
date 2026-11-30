import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SKILLS } from "../model.js";
import { LESSON_EXAMPLES } from "../data/lessons.js";
import PageHeading from "../components/PageHeading.jsx";
import { Icon } from "../components/UI.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

function Lesson({ skill }) {
  const [step, setStep] = useState(0);
  const [soundMessage, setSoundMessage] = useState("");
  const examples = LESSON_EXAMPLES[skill.id];
  const example = examples[step];
  useEffect(
    () => () => {
      window.speechSynthesis?.cancel();
    },
    [],
  );
  function speak() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(example.detail);
      utterance.lang = "en-US";
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    } else
      setSoundMessage(
        "Read this sentence together. Audio is unavailable in this browser.",
      );
  }
  function goTo(next) {
    window.speechSynthesis?.cancel();
    setStep(next);
    setSoundMessage("");
  }
  return (
    <>
      <PageHeading
        title={skill.name}
        description="Look closely. Listen together. Try saying it out loud."
        eyebrow="LEARNING ADVENTURE"
      />
      <Link className="back-link" to="/learn">
        ← All adventures
      </Link>
      <section className="lesson-workspace panel">
        <div className="lesson-meta">
          <span>INTRODUCTORY LESSON</span>
          <span>
            Example {step + 1} of {examples.length}
          </span>
        </div>
        <div className={`example ${skill.color}`}>
          <span className="example-big">{example.big}</span>
          {example.count && (
            <div className="dots">
              {Array.from({ length: example.count }, (_, i) => (
                <span key={i} />
              ))}
            </div>
          )}
          <strong>{example.word}</strong>
        </div>
        <div className="example-description">
          <p>{example.detail}</p>
          <button className="hear-button" onClick={speak}>
            <Icon name="sound" size={22} />
            Listen
          </button>
        </div>
        {soundMessage && (
          <p className="quiet-note" role="status">
            {soundMessage}
          </p>
        )}
        <div className="lesson-actions">
          <button
            className="button secondary"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
          >
            ← Previous
          </button>
          <span
            className="step-dots"
            aria-label={`Example ${step + 1} of ${examples.length}`}
          >
            {examples.map((_, index) => (
              <i className={index === step ? "active" : ""} key={index} />
            ))}
          </span>
          {step < examples.length - 1 ? (
            <button className="button primary" onClick={() => goTo(step + 1)}>
              Next
              <Icon name="arrow" size={19} />
            </button>
          ) : (
            <Link className="button primary" to={`/practice/${skill.id}`}>
              Try practice
              <Icon name="arrow" size={19} />
            </Link>
          )}
        </div>
      </section>
      <p className="quiet-note preview-note">
        This is an introductory preview. It doesn’t mark a full lesson as
        completed.
      </p>
    </>
  );
}

export default function LearningPage() {
  const { skillId } = useParams();
  const skill = SKILLS.find((s) => s.id === skillId);
  return skill ? <Lesson key={skill.id} skill={skill} /> : <NotFoundPage />;
}
