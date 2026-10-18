import React from "react";
export default function Icon({ name = "arrow", className = "" }) {
  const paths = {
    arrow: (
      <>
        <path d="M6 18 18 6M6 6h12v12" />
      </>
    ),
    right: <path d="M4 12h16m-6-6 6 6-6 6" />,
    down: <path d="M12 4v16m-6-6 6 6 6-6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: (
      <>
        <path d="M5 8h14M9 12h10M5 16h14" />
        <circle cx="5.5" cy="12" r=".5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    code: <path d="m7 6-5 6 5 6M17 6l5 6-5 6m-4-16-2 20" />,
    layers: (
      <>
        <path d="m12 3 10 6-10 6L2 9l10-6Zm-9 11 9 5 9-5M3 18l9 5 9-5" />
      </>
    ),
    refresh: (
      <>
        <path d="M21 10a9 9 0 0 0-16-5L2 8m0-6v6h6M3 14a9 9 0 0 0 16 5l3-3m0 6v-6h-6" />
      </>
    ),
    design: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-4h2a4 4 0 0 0 4-4c0-4-4-6-9-6Z" />
        <circle cx="6.5" cy="10" r=".7" />
        <circle cx="10" cy="6.5" r=".7" />
        <circle cx="15" cy="6.5" r=".7" />
      </>
    ),
    chat: (
      <>
        <path d="M19 17a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3l4 4v-4h7Z" />
        <path d="M7 9h.01M12 9h.01M17 9h.01" />
      </>
    ),
    pencil: (
      <>
        <path d="m15 3 6 6-12 12H3v-6L15 3Zm-3 3 6 6M3 15l6 6" />
      </>
    ),
    rocket: (
      <>
        <path d="M14 4c4-2 7-1 7-1s1 3-1 7l-7 7-6-6 7-7ZM7 11H3l-1 6 6-1m5 1v5l6-2v-5M7 18l-4 4" />
        <circle cx="16" cy="8" r="1.5" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z" />
        <path d="M8 7c.2-.4 1-.4 1.2 0l1 2c.2.4-.5 1-.8 1.3a7 7 0 0 0 3.3 3.3c.3-.3.9-1 1.3-.8l2 1c.4.2.4 1 0 1.2-2 1.5-4.8-.1-6.4-1.7C8 11.7 6.5 9 8 7Z" />
      </>
    ),
  };
  return (
    <svg
      className={`icon ${className}`}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}
