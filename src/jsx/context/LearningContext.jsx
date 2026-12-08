import React, { createContext, useContext, useEffect, useState } from "react";
import {
  SKILLS,
  accuracy,
  filterSessions,
  recommendedSkill,
  rewardSummary,
} from "../../model.js";
import { loadProfiles, saveProfiles } from "../../lib/profiles.js";
import { emptyState } from "../../lib/store.js";

import { advanceLesson, evaluateAnswer } from "../../data/curriculum.js";

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [data, setData] = useState(loadProfiles);
  const state = data.list.find((p) => p.id === data.active).state;
  const setState = (change) =>
    setData((d) => ({ ...d, list: d.list.map((p) => (p.id === d.active ? { ...p, state: change(p.state) } : p)) }));
  const [days, setDays] = useState(7);
  const [version, setVersionState] = useState(() => {
    try {
      return localStorage.getItem("littlebloom-version") === "bn" ? "bn" : "en";
    } catch {
      return "en";
    }
  });
  const setVersion = (v) => {
    setVersionState(v);
    try {
      localStorage.setItem("littlebloom-version", v);
    } catch {}
  };
  const [toast, setToast] = useState("");
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    setStorageError(!saveProfiles(data));
  }, [data]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 4200);
    return () => clearTimeout(timer);
  }, [toast]);
  const sessions = filterSessions(state.sessions, days);
  const percent = accuracy(sessions);
  const previousStart = new Date();
  previousStart.setDate(previousStart.getDate() - days);
  const previousAccuracy = accuracy(
    filterSessions(state.sessions, days, previousStart),
  );
  const delta =
    percent != null && previousAccuracy != null
      ? percent - previousAccuracy
      : null;
  const value = {
    state,
    version,
    setVersion,
    days,
    setDays,
    sessions,
    percent,
    delta,
    toast,
    storageError,
    totalCorrect: sessions.reduce((n, s) => n + s.correct, 0),
    minutes: sessions.reduce((n, s) => n + s.minutes, 0),
    completed: SKILLS.reduce(
      (n, s) => n + state.completedLessons[s.id].length,
      0,
    ),
    totalLessons: SKILLS.reduce((n, s) => n + s.total, 0),
    recommended: recommendedSkill(sessions),
    rewards: rewardSummary(state),
    updateChild(child) {
      setState((s) => ({ ...s, child }));
      setToast("Your little learner’s details are updated.");
    },
    savePractice(session) {
      setState((s) =>
        s.sessions.some((x) => x.id === session.id)
          ? s
          : { ...s, sessions: [...s.sessions, session] },
      );
    },
    recordAnswer(answer) {
      const verified = evaluateAnswer(answer.questionId, answer.choice);
      setState((s) =>
        s.attempts.some(
          (a) =>
            a.sessionId === answer.sessionId &&
            a.questionId === answer.questionId,
        )
          ? s
          : { ...s, attempts: [...s.attempts, { ...answer, ...verified }] },
      );
    },
    visitLesson(lessonId, step, complete = false) {
      setState((s) => advanceLesson(s, lessonId, step, complete));
      if (complete) setToast("Lesson completed. Lovely work!");
    },
    profiles: data.list.map((p) => ({ id: p.id, ...p.state.child })),
    activeId: data.active,
    switchChild(id) {
      setData((d) => ({ ...d, active: id }));
    },
    addChild(name, age) {
      const id = `c${Date.now()}`;
      const child = { name, age, avatar: name.slice(0, 1).toUpperCase() };
      setData((d) => ({ active: id, list: [...d.list, { id, state: emptyState(child) }] }));
    },
    removeChild(id) {
      setData((d) => {
        const list = d.list.filter((p) => p.id !== id);
        return list.length ? { list, active: d.active === id ? list[0].id : d.active } : d;
      });
    },
    resetDemo() {
      setState(() => emptyState(state.child));
      setToast("Learning progress has been reset.");
    },
  };
  return (
    <LearningContext.Provider value={value}>
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const value = useContext(LearningContext);
  if (!value) throw new Error("LearningProvider is required.");
  return value;
}
