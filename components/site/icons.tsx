import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };

export function BrandMark({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
      <path
        d="M11 40 24 8l13 32"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M17.5 29h13" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <circle cx="40" cy="40" r="4" fill="currentColor" />
    </svg>
  );
}

export function ArrowRight({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUp({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GlobeIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 12h18M12 3c2.5 2.6 3.9 5.7 3.9 9s-1.4 6.4-3.9 9c-2.5-2.6-3.9-5.7-3.9-9s1.4-6.4 3.9-9Z" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ChevronDown({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m4 11 8-7 8 7v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20v-9Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M10 21v-6h4v6" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function XIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.7-.34-3.9-.93L3 21l1.6-4.36A8.5 8.5 0 1 1 21 12Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="8.6" cy="12" r="1.15" fill="currentColor" />
      <circle cx="12.5" cy="12" r="1.15" fill="currentColor" />
      <circle cx="16.4" cy="12" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function SendIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="m4 12 16-7-5 16-3.2-6.8L4 12Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="m11.8 14.2 3.4-3.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function ThumbsUpIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 10v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3Zm0 0 4.2-7.2c1.7 0 2.8 1.3 2.8 2.9 0 .8-.2 1.8-.5 2.7h4.3c1.5 0 2.6 1.3 2.3 2.8l-1.5 6.5c-.3 1.4-1.5 2.3-2.9 2.3H7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function ThumbsDownIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M17 14V4h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-3Zm0 0-4.2 7.2c-1.7 0-2.8-1.3-2.8-2.9 0-.8.2-1.8.5-2.7H6.2c-1.5 0-2.6-1.3-2.3-2.8l1.5-6.5C5.7 4.9 6.9 4 8.3 4H17" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

/* Social glyphs (hand-drawn, simple) */


export function InIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.4 8.6a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM4.8 10.2h3.2v9H4.8v-9Zm5.4 0h3v1.4c.5-.9 1.7-1.6 3-1.6 2.5 0 4 1.5 4 4.3v4.9h-3.2v-4.4c0-1.4-.6-2.2-1.7-2.2-1.2 0-1.9.8-1.9 2.2v4.4h-3.2v-9Z" />
    </svg>
  );
}





export function GithubIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5A9.5 9.5 0 0 0 2.5 12c0 4.2 2.7 7.8 6.5 9 .5.1.6-.2.6-.5v-1.7c-2.6.6-3.2-1.1-3.2-1.1-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1 .6-1.3-2.1-.2-4.3-1-4.3-4.6 0-1 .4-1.8 1-2.5-.1-.2-.5-1.2.1-2.5 0 0 .8-.2 2.6 1a9 9 0 0 1 4.6 0c1.8-1.2 2.6-1 2.6-1 .6 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.5 0 3.6-2.2 4.4-4.3 4.6.3.3.7.9.7 1.8v2.6c0 .3.2.6.7.5a9.5 9.5 0 0 0 6.5-9A9.5 9.5 0 0 0 12 2.5Z" />
    </svg>
  );
}

export function LeetCodeIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M15 3 7.6 10.4a3.4 3.4 0 0 0 0 4.8l3 3a3.4 3.4 0 0 0 4.8 0l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11 13h9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function WhatsAppIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a9.9 9.9 0 0 0-8.6 14.9L2 22l5.3-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.5.2-.7l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}

export function MapPinIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.6" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function PhoneIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function MailIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FileIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 3h8l5 5v13H6V3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 3v5h5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PythonIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3c-2.8 0-4.4 1.2-4.4 3v2.5h4.7v.8H5.6c-1.7 0-3 1.7-3 3.7 0 2 1.3 3.6 3 3.6h1.9v-2.4c0-1.8 1.5-3.2 3.4-3.2h4.5c1.4 0 2.6-1.2 2.6-2.6V6c0-1.8-1.5-3-3.4-3H12Zm-2.2 2.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#3776AB" />
      <path d="M12 21c2.8 0 4.4-1.2 4.4-3v-2.5h-4.7v-.8h6.7c1.7 0 3-1.7 3-3.7 0-2-1.3-3.6-3-3.6h-1.9v2.4c0 1.8-1.5 3.2-3.4 3.2H8.6C7.2 13 6 14.2 6 15.6V18c0 1.8 1.5 3 3.4 3H12Zm2.2-2.2a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" fill="#FFD43B" />
    </svg>
  );
}

export function TsIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
      <path d="M8 10.5h8.4v2h-3.1v7h-2.2v-7H8v-2Zm8.8 5.6c.5 1.4 1.7 2.1 3 2.1 1.4 0 2.5-.7 2.5-1.9 0-.9-.6-1.4-1.8-1.7l-1.2-.3c-1.9-.5-3.1-1.5-3.1-3.2 0-1.9 1.5-3.1 3.5-3.1 1.7 0 3 .7 3.7 2.1l-1.8 1c-.4-.9-1.1-1.3-1.9-1.3-1 0-1.7.6-1.7 1.4 0 .8.6 1.1 1.6 1.4l1.2.3c2.1.6 3.3 1.6 3.3 3.4 0 2-1.6 3.3-3.8 3.3-1.9 0-3.3-.9-3.9-2.4l1.4-1.1Z" fill="#fff" />
    </svg>
  );
}

export function DockerIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 13.5h18c-.4 3.2-2.4 5.3-5.5 5.3h-5C6 18.8 3.6 16.6 3 13.5Z" fill="#2496ED" />
      <rect x="5" y="10.5" width="3" height="3" fill="#2496ED" />
      <rect x="9" y="10.5" width="3" height="3" fill="#2496ED" />
      <rect x="13" y="10.5" width="3" height="3" fill="#2496ED" />
      <rect x="9" y="7" width="3" height="3" fill="#2496ED" />
      <rect x="13" y="7" width="3" height="3" fill="#2496ED" />
      <rect x="13" y="3.5" width="3" height="3" fill="#2496ED" />
    </svg>
  );
}

export function PostgresIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#336791" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" fill="#336791" />
      <ellipse cx="12" cy="18.5" rx="8" ry="3" fill="#4a81b3" />
      <ellipse cx="12" cy="12" rx="8" ry="3" fill="#4a81b3" />
      <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#5d9cd6" />
    </svg>
  );
}

export function LangChainIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="9" width="8.5" height="6" rx="3" transform="rotate(-30 7.2 12)" stroke="#1C3C3C" strokeWidth="2" />
      <rect x="12.5" y="9" width="8.5" height="6" rx="3" transform="rotate(-30 16.7 12)" stroke="#1C3C3C" strokeWidth="2" />
      <path d="M15 8.5 12 3.5" stroke="#1C3C3C" strokeWidth="2" strokeLinecap="round" />
      <circle cx="11.5" cy="3" r="1.4" fill="#1C3C3C" />
    </svg>
  );
}

export function CloudIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M7 18h10a4.5 4.5 0 0 0 .9-8.9A6 6 0 0 0 6.3 8.2 4.6 4.6 0 0 0 7 18Z" fill="#4285F4" />
      <path d="M7 18h10a4.5 4.5 0 0 0 3.2-7.7 4.5 4.5 0 0 1-4 7.2H7Z" fill="#34A853" opacity=".55" />
    </svg>
  );
}

/* Tool icons */





export function ReactIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#111" />
      <path d="M9 9v6.5M9.2 9l7.6 9.6M14.8 9v5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}


export function NodeIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="#3C873A" />
      <path d="M8 9v6l4 2.2M14 15.5c0 1 1.4 1.5 2.5 1s1.6-1.7.8-2.6" stroke="#fff" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
