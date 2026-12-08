import ThemeToggle from "./ThemeToggle.jsx";
import React from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { BloomMark, Icon } from "./UI.jsx";
import AppFooter from "./AppFooter.jsx";
import PageViewport from "./PageViewport.jsx";
import { StarChip } from "./RewardsPanel.jsx";
import { tr } from "../../lib/i18n.js";

// Language of the page: a topic page follows its own topic, everything else the chosen version.
export function pageLang(pathname, version) {
  const topic = pathname.split("/").filter(Boolean)[1] || "";
  return topic.startsWith("bn-") ? "bn" : topic.startsWith("en-") ? "en" : version;
}
// One predictable "back" step for every learning and practice page.
export function backTarget(pathname, lang = "en") {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "practice")
    return parts.length === 1
      ? { to: "/learn", label: tr(lang, "backHome") }
      : { to: "/practice", label: tr(lang, "backTopics") };
  if (parts[0] === "learn") {
    if (parts.length === 2) return { to: "/learn", label: tr(lang, "backTopics") };
    if (parts.length >= 3) return { to: `/learn/${parts[1]}`, label: tr(lang, "backLessons") };
  }
  return null;
}
function BackButton() {
  const { pathname } = useLocation();
  const { version } = useLearning();
  const target = backTarget(pathname, pageLang(pathname, version));
  if (!target) return null;
  return (
    <Link className="back-button" to={target.to}>
      <span aria-hidden="true">←</span>
      {target.label}
    </Link>
  );
}

export default function ChildLayout() {
  const { storageError, version } = useLearning();
  const { pathname } = useLocation();
  const lang = pageLang(pathname, version);
  return (
    <div className="child-space">
      <header className="child-topbar">
        <Link
          className="brand"
          to="/learn"
          aria-label="LittleBloom learning home"
        >
          <BloomMark />
          <span>
            little<span className="brand-bloom">bloom</span>
          </span>
        </Link>
        <nav className="child-tabs" aria-label="Child pages">
          <NavLink
            to="/learn"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <Icon name="book" size={18} />
            {tr(lang, "learn")}
          </NavLink>
          <NavLink
            to="/practice"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <Icon name="star" size={18} />
            {tr(lang, "practice")}
          </NavLink>
        </nav>
        <ThemeToggle />
        <StarChip />
        <Link className="parent-return" to="/">
          <Icon name="grid" size={16} />
          {tr("en", "parent")}
        </Link>
      </header>
      <PageViewport as="main" id="main" className="child-main" label="Child learning page">
        <BackButton />
        <Outlet />
        {storageError && (
          <p className="storage-warning" role="alert">
            Your browser couldn’t save these changes. Keep this tab open to
            retain them.
          </p>
        )}
      </PageViewport>
      <div className="child-footer">
        <AppFooter />
      </div>
    </div>
  );
}
