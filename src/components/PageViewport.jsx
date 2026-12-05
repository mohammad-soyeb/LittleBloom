import React, { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export default function PageViewport({
  as: Element = "div",
  className = "",
  label,
  children,
  ...props
}) {
  const { pathname } = useLocation();
  const viewport = useRef(null);

  useLayoutEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Element
      {...props}
      ref={viewport}
      className={`page-viewport ${className}`}
      role={Element === "main" ? undefined : "region"}
      aria-label={label}
      data-page-route={pathname}
      tabIndex={-1}
    >
      <div className="active-page" key={pathname}>
        {children}
      </div>
    </Element>
  );
}
