// Minimal inline icon set (stroke style) used across feature sections.
const paths = {
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  car: <><path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11" /><path d="M4 16v-3h16v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1M6 17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-1" /><circle cx="7.5" cy="14.5" r="0.6" /><circle cx="16.5" cy="14.5" r="0.6" /></>,
  badge: <><path d="M12 3l2.4 1.7 2.9-.2 1 2.7 2.4 1.6-.9 2.8.9 2.8-2.4 1.6-1 2.7-2.9-.2L12 21l-2.4-1.7-2.9.2-1-2.7L3.3 15l.9-2.8-.9-2.8 2.4-1.6 1-2.7 2.9.2Z" /><path d="m9.5 12 1.8 1.8 3.2-3.6" /></>,
  bed: <><path d="M3 17v-5a2 2 0 0 1 2-2h10a4 4 0 0 1 4 4v3M3 13h18M3 17v2M21 16v3" /><path d="M6 10V8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" /></>,
  receipt: <><path d="M6 3h12v18l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3L6 21V3Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  chat: <><path d="M4 5h16v11H9l-5 4V5Z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
  phone: <><path d="M6 3h3l2 5-2 1.5a12 12 0 0 0 5.5 5.5L18 13l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" /><circle cx="12" cy="11" r="2.2" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
};

export default function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name] || paths.compass}
    </svg>
  );
}
