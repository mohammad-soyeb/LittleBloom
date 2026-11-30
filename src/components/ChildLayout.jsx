import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useLearning } from "../context/LearningContext.jsx";
import { BloomMark, Icon } from "./UI.jsx";
import AppFooter from "./AppFooter.jsx";
import PageViewport from "./PageViewport.jsx";

export default function ChildLayout() {
  const { state, storageError } = useLearning();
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
            Learn
          </NavLink>
          <NavLink
            to="/practice"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <Icon name="star" size={18} />
            Practice
          </NavLink>
        </nav>
        <Link className="parent-return" to="/">
          <Icon name="grid" size={16} />
          Parent dashboard
        </Link>
      </header>
      <PageViewport as="main" id="main" className="child-main" label="Child learning page">
        <p className="child-greeting">
          <span className="child-avatar mini">{state.child.avatar}</span>A
          little adventure for {state.child.name}
        </p>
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
