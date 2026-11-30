import React, { useRef, useState } from "react";
import { SKILLS, PRACTICE, scoreAnswers } from "../model.js";
import { Icon } from "./UI.jsx";

export default function PracticeExercise({ skillId, finish, close, name }) {
  const skill = SKILLS.find((s) => s.id === skillId);
  const questions = PRACTICE[skillId];
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const started = useRef(Date.now());
  const saved = useRef(false);
  const q = questions[index];
  const current = answers.find((a) => a.questionId === q.id);
  function next() {
    if (index < questions.length - 1) {
      setIndex(index + 1);
      return;
    }
    if (saved.current) return;
    saved.current = true;
    const scored = scoreAnswers(skillId, answers);
    finish({
      id: crypto.randomUUID(),
      skillId,
      ...scored,
      date: new Date().toISOString(),
      minutes: Math.max(1, Math.ceil((Date.now() - started.current) / 60000)),
      title: `${skill.shortName} quick practice`,
      kind: "practice",
      answers,
    });
    setResult(scored);
  }
  return (
    <section
      className="practice-workspace panel"
      aria-label="Practice activity"
    >
      <div className="exercise-heading">
        <h2>
          {result
            ? "A lovely little effort!"
            : `${skill.shortName} · quick practice`}
        </h2>
      </div>
      {result ? (
        <div className="practice-result">
          <span className="result-star">
            <Icon name="star" size={50} />
          </span>
          <h3>Well done, {name}!</h3>
          <p>
            You got{" "}
            <strong>
              {result.correct} of {result.total}
            </strong>{" "}
            first answers right.
          </p>
          <p>
            Every try helps you learn. Your result is saved in the dashboard.
          </p>
          <button className="button primary" onClick={close}>
            Back to dashboard
            <Icon name="arrow" size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="practice-meta">
            <span>
              Question {index + 1} of {questions.length}
            </span>
            <span>
              Take your time
              <Icon name="heart" size={14} />
            </span>
          </div>
          <div className="practice-progress">
            <i style={{ width: `${(index / questions.length) * 100}%` }} />
          </div>
          <h3 className="question">{q.prompt}</h3>
          {q.count ? (
            <div className="counting-dots">
              {Array.from({ length: q.count }, (_, i) => (
                <span key={i} />
              ))}
            </div>
          ) : q.word ? (
            <div className="word-card">{q.word}</div>
          ) : null}
          <div className="answer-options">
            {q.options.map((option) => (
              <button
                key={option}
                disabled={!!current}
                className={`answer ${current?.choice === option ? "chosen" : ""} ${current && option === q.answer ? "correct" : ""}`}
                onClick={() =>
                  setAnswers([...answers, { questionId: q.id, choice: option }])
                }
              >
                {q.shape && (
                  <span className="answer-shape" aria-hidden="true">
                    {{ Circle: "●", Square: "■", Triangle: "▲" }[option]}
                  </span>
                )}
                {option}
              </button>
            ))}
          </div>
          <div className="answer-feedback" role="status">
            {current &&
              (current.choice === q.answer ? (
                <span>
                  <Icon name="check" size={18} />
                  Lovely work! You found it.
                </span>
              ) : (
                <span>
                  Good try! The answer is {q.answer}. Let’s keep exploring.
                </span>
              ))}
          </div>
          <div className="dialog-actions">
            <button
              className="button primary"
              disabled={!current}
              onClick={next}
            >
              {index === questions.length - 1
                ? "Finish practice"
                : "Next question"}
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
