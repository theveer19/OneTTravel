// The site's signature: cities joined by a short dotted line, like a route on a map.
// Accepts an array of stops, or a string such as "Delhi → Agra → Jaipur".
export default function Route({ stops, max, tone = "light", className = "", renderStop }) {
  const list = Array.isArray(stops)
    ? stops
    : String(stops || "")
        .split(/\s*(?:→|->)\s*/)
        .filter(Boolean);
  const shown = max ? list.slice(0, max) : list;
  const more = list.length - shown.length;
  const line = tone === "dark" ? "border-cream/40" : "border-graphite/30";

  return (
    <p className={`flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      {shown.map((s, i) => (
        <span key={`${s}-${i}`} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden className={`w-3 border-t border-dashed ${line}`} />}
          {renderStop ? renderStop(s, i) : <span>{s}</span>}
        </span>
      ))}
      {more > 0 && <span className="opacity-70">+{more}</span>}
      <span className="sr-only">{list.join(", ")}</span>
    </p>
  );
}
