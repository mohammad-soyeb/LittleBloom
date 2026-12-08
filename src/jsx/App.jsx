import React, { useLayoutEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { LearningProvider, useLearning } from "./context/LearningContext.jsx";
import ParentLayout from "./components/ParentLayout.jsx";
import ChildLayout from "./components/ChildLayout.jsx";
import { Icon } from "./components/UI.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ProgressPage from "./pages/ProgressPage.jsx";
import SkillProgressPage from "./pages/SkillProgressPage.jsx";
import InsightsPage from "./pages/InsightsPage.jsx";
import SessionDetailPage from "./pages/SessionDetailPage.jsx";
import ActivityPage from "./pages/ActivityPage.jsx";
import ChildHomePage from "./pages/ChildHomePage.jsx";
import LearningPage from "./pages/LearningPage.jsx";
import PracticeHomePage from "./pages/PracticeHomePage.jsx";
import PracticePage from "./pages/PracticePage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import ReportPage from "./pages/ReportPage.jsx";
import { ParentGate, LockOnChild } from "./components/ParentLock.jsx";

function PageNavigation() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const titles = {
      "/": "Parent Dashboard",
      "/progress": "Learning Progress",
      "/insights": "Practice Insights",
      "/activity": "Recent Activity",
      "/learn": "Learning Adventures",
      "/practice": "Practice Adventures",
      "/settings": "Settings",
      "/report": "Weekly Report",
      "/help": "A Little Help",
    };
    document.title = `LittleBloom · ${titles[pathname] || (pathname.startsWith("/learn/") ? "Learning" : pathname.startsWith("/practice/") ? "Practice" : pathname.startsWith("/activity/") ? "Practice Result" : pathname.startsWith("/progress/") ? "Subject Progress" : "Page Not Found")}`;
    document.getElementById("page-title")?.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

function Feedback() {
  const { toast } = useLearning();
  return toast ? (
    <div className="toast" role="status">
      <Icon name="check" size={18} />
      {toast}
    </div>
  ) : null;
}

export default function App() {
  return (
    <HashRouter>
      <LearningProvider>
        <PageNavigation />
        <Routes>
          <Route element={<ParentGate><ParentLayout /></ParentGate>}>
            <Route path="report" element={<ReportPage />} />
            <Route index element={<DashboardPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="progress/:skillId" element={<SkillProgressPage />} />
            <Route path="insights" element={<InsightsPage />} />
            <Route path="activity" element={<ActivityPage />} />
            <Route path="activity/:sessionId" element={<SessionDetailPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="help" element={<HelpPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route element={<LockOnChild><ChildLayout /></LockOnChild>}>
            <Route path="learn" element={<ChildHomePage />} />
            <Route path="learn/:skillId" element={<LearningPage />} />
            <Route path="learn/:skillId/:lessonId" element={<LearningPage />} />
            <Route path="practice" element={<PracticeHomePage />} />
            <Route path="practice/:skillId" element={<PracticePage />} />
          </Route>
        </Routes>
        <Feedback />
      </LearningProvider>
    </HashRouter>
  );
}
