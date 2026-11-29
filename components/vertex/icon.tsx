import type { ReactNode } from "react";

const glyphs = {
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4M12 2V1"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  play: <><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z" fill="currentColor" strokeWidth="1"/></>,
  file: <><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 13h7M9 17h5"/></>,
  bookmark: <path d="M5 4h14v17l-7-4-7 4Z"/>,
  bars: <><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="10" y="9" width="4" height="11" rx="1"/><rect x="17" y="4" width="4" height="16" rx="1"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  user: <><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Z"/></>,
  right: <path d="m9 5 7 7-7 7"/>,
  arrow: <path d="M3 12h17m-7-7 7 7-7 7"/>,
  star: <path d="m12 2 3 6.5 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-.9Z"/>,
  left: <path d="m15 5-7 7 7 7"/>,
  down: <path d="m6 9 6 6 6-6"/>,
  external: <><path d="M13 4h7v7m0-7-9 9"/><path d="M10 5H5v14h14v-5"/></>,
  folder: <path d="M3 6h7l2 2h9v12H3z"/>,
  progress: <path d="M15 3a9 9 0 1 1-8 1"/>,
  check: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></>,
  eye: <><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></>,
  grid: <><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><rect x="14" y="14" width="8" height="8" rx="1"/></>,
  target: <><path d="M14 3a9 9 0 1 0 7 9m-6-5a5 5 0 1 0 2 5m-5 0 8-8m-1 3h3m-2-1V2M7 20l-1 2m11-2 1 2"/><circle cx="12" cy="12" r="1.5"/></>,
  accessible: <><circle cx="12" cy="4" r="2"/><path d="m5 8 7 2 7-2m-7 2v5m0 0-3 6m3-6 3 6"/></>,
} satisfies Record<string, ReactNode>;

type IconName = keyof typeof glyphs;

const filledGlyphs: Partial<Record<IconName, ReactNode>> = {
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" fill="currentColor"/><path d="M10 21h4"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6" strokeWidth="3"/><path d="m16 16 5 5" strokeWidth="3"/></>,
  play: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 6v8l6-4-6-4Z"/>,
  file: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M5 2h9l6 6v14H5V2Zm9 3v4h4l-4-4Zm-5 7v1.5h7V12H9Zm0 4v1.5h5V16H9Z"/>,
  bookmark: <path d="M5 4h14v17l-7-4-7 4Z" fill="currentColor"/>,
  bars: <path d="M3 14h4v6H3zm7-5h4v11h-4zm7-5h4v16h-4z" fill="currentColor"/>,
  clock: <path fill="currentColor" stroke="none" fillRule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-.75 4v6.4l4.3 2.85.83-1.25-3.63-2.4V6h-1.5Z"/>,
  user: <><circle cx="12" cy="7" r="4" fill="currentColor"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Z" fill="currentColor"/></>,
  right: <path d="m9 5 7 7-7 7" strokeWidth="3"/>,
};

export function Icon({ name, filled = false }: { name: IconName; filled?: boolean }) {
  return (
    <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {filled ? filledGlyphs[name] ?? glyphs[name] : glyphs[name]}
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="vertex-wordmark">
      <svg width="34" height="30" viewBox="0 0 34 30" fill="currentColor" aria-hidden="true">
        <path d="M0 0h17l-2.6 4.5H9.1L17 18.1l8-13.6h-8L19.6 0H34L17 30Z"/>
      </svg>
      <span>Vertex</span>
    </span>
  );
}

export const specimenIcons = ["bell", "search", "play", "file", "bookmark", "bars", "clock", "user", "right"] as const;
