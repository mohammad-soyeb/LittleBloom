import React, { createContext, useContext, useEffect, useState } from "react";
import {
  SKILLS,
  accuracy,
  createDemoState,
  filterSessions,
  recommendedSkill,
} from "../model.js";
import { loadDemo, saveDemo } from "../lib/store.js";

const LearningContext = createContext(null);

export function LearningProvider({ children }) {
  const [state, setState] = useState(loadDemo);
  const [days, setDays] = useState(7);
  const [toast, setToast] = useState("");
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    setStorageError(!saveDemo(state));
  }, [state]);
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
    updateChild(child) {
      setState((s) => ({ ...s, child }));
      setToast("Your little learner’s details are updated.");
    },
    savePractice(session) {
      setState((s) => ({ ...s, sessions: [...s.sessions, session] }));
    },
    resetDemo() {
      setState(createDemoState());
      setToast("The sample dashboard is restored.");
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
