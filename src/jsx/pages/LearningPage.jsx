import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SKILLS } from "../../model.js";
import { catalogFor, findLesson, skillLang, speechLang } from "../../data/curriculum.js";
import { useLearning } from "../context/LearningContext.jsx";
import { say, stopSpeaking } from "../../lib/speech.js";
import { tr } from "../../lib/i18n.js";
import LearningArt, { ShapeArt } from "../components/LearningArt.jsx";
import TracePad from "../components/TracePad.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

function Preview({ item }) {
  if (item.kind === "color") return <i className="preview-dot" style={{ background: item.hex }} />;
  if (item.kind === "shape") return <ShapeArt name={item.shapeName} />;
  return <span>{item.picture || item.symbol}</span>;
}

function Lesson({ lesson, skill }) {
  const { state, visitLesson } = useLearning();
  const lang = skillLang(skill.id);
  const progress = state.lessonProgress[lesson.id];
  const [step, setStep] = useState(progress?.step || 0);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [tracing, setTracing] = useState(false);
  const item = lesson.items[step];
  useEffect(() => {
    visitLesson(lesson.id, step);
    return stopSpeaking;
  }, [lesson.id, step]);
  const go = (n) => {
    setTracing(false);
    setMessage("");
    setStep(n);
  };
  function next() {
    if (step < lesson.items.length - 1) go(step + 1);
    else {
      visitLesson(lesson.id, step, true);
      setDone(true);
      stopSpeaking();
    }
  }
  const following = catalogFor(skill.id).find((l) => !state.completedLessons[skill.id].includes(l.id) && l.id !== lesson.id);
  const heads = (x) => x.picture ? `${x.picture} ${x.word}` : x.symbol ? `${x.symbol} ${x.sub || ""}` : x.word;
  if (done)
    return (
      <section className="lesson-workspace panel celebration" lang={lang}>
        <span className="celebration-star" aria-hidden="true">★</span>
        <h2>{tr(lang, "lessonComplete")}</h2>
        <p className="learned-list">{lesson.items.slice(0, 12).map(heads).join(" · ")}</p>
        <div className="lesson-actions center">
          <Link className="button secondary" to={`/practice/${skill.id}`}>{tr(lang, "playPractice")}</Link>
          {following ? (
            <Link className="button primary" to={`/learn/${skill.id}/${following.id}`}>{tr(lang, "nextLesson")}</Link>
          ) : (
            <Link className="button primary" to="/learn">{tr(lang, "chooseTopic")}</Link>
          )}
        </div>
      </section>
    );
  const last = step === lesson.items.length - 1;
  return (
    <section className={`lesson-workspace panel ${skill.color}`} lang={lang}>
      <div className="lesson-meta">
        <span>{skill.name} · {lesson.title}</span>
        <span>{tr(lang, "cardOf", step + 1, lesson.items.length)}</span>
      </div>
      <div className="lesson-body">
        <div className="lesson-stage">
          {item.symbol && (
            <div className={`learning-symbol ${item.symbol.length > 3 ? "long" : ""}`}>
              {item.symbol}
              {item.sub && <span className="number-word">{item.sub}</span>}
            </div>
          )}
          <div className="art-slot">
            <LearningArt item={item} />
          </div>
        </div>
        <div className="lesson-side">
          <h2>{item.heading}</h2>
          {item.chip && <span className="animal-sound">🔊 {item.chip}</span>}
          <p className="speech-text">{item.speech}</p>
          <button className="hear-button" onClick={() => say(item.speech, setMessage, speechLang(lang))}>
            🔊 {tr(lang, "listen")}
          </button>
          {message && <p role="status" className="lesson-note">{message}</p>}
          {item.trace && (
            <button className="button secondary trace-toggle" aria-expanded={tracing} onClick={() => setTracing((t) => !t)}>
              ✏️ {tracing ? tr(lang, "hideTrace") : tr(lang, "trace")}
            </button>
          )}
        </div>
        {tracing && item.trace && (
          <div className="trace-overlay">
            <TracePad key={item.trace} text={item.trace} lang={lang} />
          </div>
        )}
      </div>
      <div className="lesson-actions">
        <button className="button secondary" disabled={step === 0} onClick={() => go(step - 1)}>← {tr(lang, "prev")}</button>
        <div className="lesson-meter" aria-label={tr(lang, "cardOf", step + 1, lesson.items.length)}>
          <i style={{ width: `${((step + 1) / lesson.items.length) * 100}%` }} />
        </div>
        <button className="button primary" onClick={next}>{last ? tr(lang, "complete") : `${tr(lang, "nextCard")} →`}</button>
      </div>
    </section>
  );
}
export default function LearningPage() {
  const { skillId, lessonId } = useParams();
  const { state } = useLearning();
  const skill = SKILLS.find((s) => s.id === skillId);
  if (!skill) return <NotFoundPage />;
  const lang = skillLang(skillId);
  if (lessonId) {
    const lesson = findLesson(lessonId);
    return lesson?.skillId === skillId ? <Lesson key={lesson.id} lesson={lesson} skill={skill} /> : <NotFoundPage />;
  }
  return (
    <div lang={lang}>
      <h1 className="compact-title" id="page-title" tabIndex={-1}>
        <span className={`title-chip ${skill.color}`} aria-hidden="true">{skill.symbol}</span>
        {skill.name} · {tr(lang, "lessonsHeading")}
      </h1>
      <div className="lesson-grid">
        {catalogFor(skill.id).map((l) => {
          const p = state.lessonProgress[l.id];
          return (
            <Link key={l.id} to={`/learn/${skill.id}/${l.id}`} className={`lesson-tile ${skill.color}`}>
              <div className="tile-preview"><Preview item={l.items[0]} /></div>
              <div className="tile-text">
                <h2>{l.title}</h2>
                <p>{tr(lang, "cards", l.items.length)}</p>
              </div>
              <span className={`lesson-status ${p?.completedAt ? "done" : ""}`}>
                {p?.completedAt ? tr(lang, "completed") : p ? tr(lang, "cont") : tr(lang, "start")}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
