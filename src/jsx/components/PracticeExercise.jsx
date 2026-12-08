import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { makePractice, finishPractice, evaluateAnswer, skillLang, speechLang } from "../../data/curriculum.js";
import { tr } from "../../lib/i18n.js";
import { useLearning } from "../context/LearningContext.jsx";
import LearningArt, { ShapeArt } from "./LearningArt.jsx";
import { say, stopSpeaking } from "../../lib/speech.js";
export default function PracticeExercise({
  skillId,
  level,
  finish,
  close,
  name,
}) {
  const { recordAnswer } = useLearning();
  const [questions] = useState(() => makePractice(skillId, level));
  const [answers, setAnswers] = useState([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(null);
  const [audioError, setAudioError] = useState("");
  const sessionId = useRef(crypto.randomUUID());
  const start = useRef(Date.now());
  const questionStart = useRef(Date.now());
  const locked = useRef(false);
  const saved = useRef(false);
  const lang = skillLang(skillId);
  const q = questions[index];
  const current = answers.find((a) => a.questionId === q.id);
  useEffect(() => {
    questionStart.current = Date.now();
    locked.current = false;
    return stopSpeaking;
  }, [index]);
  function choose(choice) {
    if (locked.current || current) return;
    locked.current = true;
    const record = {
      ...evaluateAnswer(q.id, choice),
      sessionId: sessionId.current,
      questionIndex: index,
      level,
      responseMs: Math.max(0, Date.now() - questionStart.current),
      date: new Date().toISOString(),
      options: q.options,
    };
    recordAnswer(record);
    say(record.correct ? tr(lang, "saidRight") : tr(lang, "saidWrong", q.answer), setAudioError, speechLang(lang));
    setAnswers((a) => [...a, record]);
  }
  function next() {
    if (!current) return;
    if (index < questions.length - 1) setIndex(index + 1);
    else if (!saved.current) {
      const scored = finishPractice(questions, answers);
      saved.current = true;
      finish({
        id: sessionId.current,
        skillId,
        ...scored,
        date: new Date().toISOString(),
        minutes: Math.max(1, Math.ceil((Date.now() - start.current) / 60000)),
        durationMs: Date.now() - start.current,
        title: q.game,
        kind: "practice",
        level,
        answers,
      });
      setResult(scored);
    }
  }
  const visual = (option) => {
    const v = q.optionVisual?.[option];
    if (!v) return null;
    if (v.type === "swatch") return <i className="option-swatch" style={{ background: v.hex }} aria-hidden="true" />;
    if (v.type === "shape") return <ShapeArt name={v.name} />;
    return <span className="answer-emoji" aria-hidden="true">{v.value}</span>;
  };
  return (
    <section className="practice-workspace panel" lang={lang}>
      {result ? (
        <div className="practice-result celebration">
          <span className="celebration-star" aria-hidden="true">★</span>
          <h2>{tr(lang, "wonderful", name)}</h2>
          <p><strong>{tr(lang, "firstCorrect", result.correct, result.total)}</strong></p>
          <p className="stars-earned">{tr(lang, "starsAdded", result.correct + 3)}</p>
          <div className="lesson-actions center">
            <Link className="button secondary" to="/practice">{tr(lang, "anotherGame")}</Link>
            <button className="button primary" onClick={close}>{tr("en", "parent")}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="practice-meta">
            <span>{q.game}</span>
            <span>{tr(lang, "qOf", index + 1, questions.length)}</span>
          </div>
          <div className="practice-progress">
            <i style={{ width: `${(index / questions.length) * 100}%` }} />
          </div>
          <div className="question-row">
            <h2 className="question">{q.prompt}</h2>
            <button
              className="hear-button question-audio"
              aria-label={tr(lang, "hear")}
              title={tr(lang, "hear")}
              onClick={() => say(`${q.prompt} ${q.options.join(", ")}`, setAudioError, speechLang(lang))}
            >
              🔊
            </button>
          </div>
          {audioError && <p role="status" className="lesson-note">{audioError}</p>}
          <div className="question-picture">
            <LearningArt item={q.item} question hidePicture={!!q.hidePicture} symbol={q.showSymbol || null} />
          </div>
          <div className="answer-options">
            {q.options.map((option) => (
              <button
                key={option}
                className={`answer ${q.optionVisual ? "visual-answer" : ""} ${current?.choice === option ? "chosen" : ""} ${current && option === q.answer ? "correct" : ""}`}
                disabled={!!current}
                onClick={() => choose(option)}
              >
                {visual(option)}
                <span>{option}</span>
              </button>
            ))}
          </div>
          <div className="practice-foot">
            <div className="answer-feedback" role="status">
              {current && (current.correct ? tr(lang, "right") : tr(lang, "wrong", q.answer))}
            </div>
            <button className="button primary" disabled={!current} onClick={next}>
              {index === questions.length - 1 ? tr(lang, "finish") : `${tr(lang, "nextQ")} →`}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
