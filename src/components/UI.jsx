import React, { useEffect, useRef } from "react";

export function Icon({ name, size = 20, ...props }) {
  const paths = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    book: (
      <>
        <path d="M12 5v16M3 4c4-1 7 0 9 2 2-2 5-3 9-2v15c-4-1-7 0-9 2-2-2-5-3-9-2Z" />
      </>
    ),
    chart: (
      <>
        <path d="M4 3v17h17M8 15l4-5 4 2 5-7" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    star: (
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" />
    ),
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    edit: (
      <>
        <path d="m14 5 5 5M4 20l5-1L20 8a3.5 3.5 0 0 0-5-5L4 14Z" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 11h18m-13 5h.01m4 0h.01m4 0h.01" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    settings: (
      <>
        <path
          d="m9 3-.7 3-2.8 1L3 6l-1 4 2.4 2L4 15l-1 2 3 3 2-1 3 .6L12 22l4-1 .3-3 2.7-1 2 1 2-4-2-2 .3-3 1-2-3-3-2 1-3-.5L13 2Z"
          transform="translate(0 0) scale(.94)"
        />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    heart: (
      <path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1C-1 10 5 16 12 21c7-5 13-11 8-16Z" />
    ),
    sound: (
      <>
        <path d="m11 4-6 5H2v6h3l6 5ZM15 8a6 6 0 0 1 0 8m3-12a11 11 0 0 1 0 16" />
      </>
    ),
    bulb: (
      <>
        <path d="M9 18h6m-6 3h6M8 15a7 7 0 1 1 8 0l-1 3H9Z" />
      </>
    ),
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] || paths.star}
    </svg>
  );
}

export function BloomMark({ large = false }) {
  return (
    <svg
      className={large ? "bloom-mark large" : "bloom-mark"}
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <path
        d="M20 36V18"
        stroke="#315e4d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M20 30C7 31 7 20 7 20s13-1 13 10M20 25c12 1 13-10 13-10S20 14 20 25"
        fill="#82aa77"
      />
      <path
        d="M20 6c-7-10-15 0-8 7-10 1-9 13 2 12 0 9 12 10 14 0 10 4 15-8 6-12 4-9-8-15-14-7"
        transform="translate(0 -2) scale(.85) translate(3 0)"
        fill="#d4e895"
      />
      <circle cx="20" cy="13" r="4" fill="#f8fcdf" />
    </svg>
  );
}

export function GardenIllustration() {
  return (
    <svg
      className="garden-illustration"
      viewBox="0 0 340 210"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="187" cy="108" r="89" fill="#e1edcf" />
      <circle cx="278" cy="38" r="18" fill="#f7dc83" />
      <path
        d="M278 10v-5m0 61v-5m28-23h6m-68 0h6m48-20 4-4m-48 48 4-4"
        stroke="#dfbd61"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M177 157c-6-26-3-61 11-94m-9 70c-32-4-52-24-50-48 31-2 51 14 50 48m1-23c27-1 46-19 44-43-25 0-42 17-44 43"
        fill="#7da383"
      />
      <path
        d="M178 155c-2-26 2-60 12-88"
        stroke="#426c52"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M187 47c-21-17-37 9-16 22-24 7-8 34 11 23 1 24 31 20 28-2 23 11 36-19 13-27 18-18-6-39-22-19-4-24-34-20-14 3"
        fill="#e9bc9b"
      />
      <circle cx="195" cy="67" r="16" fill="#fae5a7" />
      <path
        d="M188 67h.01m14 0h.01m-12 6q5 4 10-1"
        stroke="#6d6040"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="m145 151 12 41h45l13-41" fill="#f8f6e8" />
      <path d="M141 151h78v11h-78z" fill="#fbf9ec" />
      <path
        d="M162 174q17 8 34-1"
        stroke="#d8d8bd"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="m81 58 3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="#b2c7a0" />
      <path d="m270 139 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#abc19a" />
      <path
        d="M72 157q4-14 14-10m-13 9q-11-6-15 2m16 0v15"
        stroke="#8eae87"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse cx="178" cy="196" rx="70" ry="5" fill="#cbdcbb" />
      <path
        d="M271 99c-10-10-17 6-5 8m5-8c9-11 18 3 7 7m-7-7 4 18"
        stroke="#9caac2"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SubjectArt({ skill, small = false }) {
  return (
    <span
      className={`subject-art ${skill.color} ${small ? "small" : ""}`}
      aria-hidden="true"
    >
      {skill.symbol === "shapes" ? (
        <svg
          width={small ? 24 : 48}
          height={small ? 24 : 48}
          viewBox="0 0 48 48"
        >
          <circle cx="16" cy="16" r="10" fill="#7daea4" />
          <rect x="23" y="23" width="18" height="18" rx="4" fill="#d7b96c" />
          <path d="m12 25 10 17H2Z" fill="#94bba3" />
        </svg>
      ) : (
        skill.symbol
      )}
    </span>
  );
}

export function Dialog({ title, children, close, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const old = document.activeElement;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (old?.isConnected) old.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-heading">
        <h2 id="dialog-title">{title}</h2>
        <button
          className="icon-button"
          aria-label="Close dialog"
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
