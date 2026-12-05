import React from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { BloomMark, Icon } from "./UI.jsx";
import AppFooter from "./AppFooter.jsx";
import PageViewport from "./PageViewport.jsx";

const navigation = [
  { to: "/", icon: "grid", label: "Parent dashboard" },
  { to: "/progress", icon: "chart", label: "Learning progress" },
  { to: "/insights", icon: "bulb", label: "Practice insights" },
  { to: "/activity", icon: "clock", label: "Recent activity" },
];

export default function ParentLayout() {
  const { pathname } = useLocation();
  const { storageError } = useLearning();
  const current = navigation.find((item) =>
    item.to === "/" ? pathname === "/" : pathname.startsWith(item.to),
  );
  const title =
    current?.label ||
    (pathname === "/settings"
      ? "Settings"
      : pathname === "/help"
        ? "A little help"
        : "Page not found");
  return (
    <div className="app-shell parent-space">
      <button
        className="skip-link"
        onClick={() => document.getElementById("main")?.focus()}
      >
        Skip to content
      </button>
      <aside className="sidebar">
        <Link className="brand" to="/" aria-label="LittleBloom home">
          <BloomMark />
          <span>
            little<span className="brand-bloom">bloom</span>
            <small>BIG LITTLE DISCOVERIES</small>
          </span>
        </Link>
        <div className="sidebar-section-label">YOUR PARENT SPACE</div>
        <nav aria-label="Parent pages">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
              aria-label={item.label}
            >
              <Icon name={item.icon} />
              {item.label}
              <span className="nav-dot" />
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-note">
          <span className="note-spark">✦</span>
          <p>
            Little steps.
            <br />
            <strong>Wonderful possibilities.</strong>
          </p>
          <span>Every child grows at their own pace.</span>
          <div className="tiny-garden">
            <BloomMark large />
          </div>
        </div>
        <div className="sidebar-bottom">
          <NavLink className="nav-item" to="/help">
            <Icon name="help" />A little help
          </NavLink>
          <NavLink className="nav-item" to="/settings">
            <Icon name="settings" />
            Settings
          </NavLink>
          <div className="parent-account">
            <span className="parent-avatar">P</span>
            <span>
              <strong>Parent space</strong>
              <small>A little care goes a long way</small>
            </span>
            <Icon name="heart" size={17} />
          </div>
        </div>
      </aside>
      <main id="main" className="main-content" tabIndex={-1}>
        <header className="topbar">
          <div className="breadcrumb">
            <Link to="/">Your space</Link>
            <span>/</span>
            <strong>{title}</strong>
          </div>
          <div className="topbar-right">
            <Link className="child-mode-link" to="/learn">
              <Icon name="book" size={15} />
              Child learning
              <Icon name="arrow" size={14} />
            </Link>
            <span className="demo-badge">
              <span />
              Saved on this device
            </span>
            <Link
              className="icon-button mobile-settings"
              to="/settings"
              aria-label="Open settings"
            >
              <Icon name="settings" />
            </Link>
            <span className="top-avatar" aria-label="Parent">
              P
            </span>
          </div>
        </header>
        <PageViewport className="routed-content" label={`${title} page`}>
          <Outlet />
        </PageViewport>
        {storageError && (
          <div className="storage-warning" role="alert">
            Your browser couldn’t save these changes. Keep this tab open to
            retain them.
          </div>
        )}
        <AppFooter />
      </main>
    </div>
  );
}
