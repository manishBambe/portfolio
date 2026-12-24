import { archive } from "@/lib/content";

/** Everything in one scannable list. Hovering a row dims the others. */
export function Archive() {
  return (
    <ul className="group/list divide-y divide-line border-y border-line">
      {archive.map((a) => (
        <li
          key={a.name}
          className="grid gap-1 px-2 py-4 transition duration-300 sm:grid-cols-[64px_1.3fr_1fr_1.3fr] sm:items-center sm:gap-4 [@media(hover:hover)]:group-hover/list:opacity-40 [@media(hover:hover)]:hover:bg-surface [@media(hover:hover)]:hover:!opacity-100"
        >
          <span className="font-mono text-xs text-muted">{a.year}</span>
          <span className="font-medium">
            {a.href ? (
              <a href={a.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{a.name} ↗</a>
            ) : (
              a.name
            )}
          </span>
          <span className="text-sm text-muted">{a.context}</span>
          <span className="font-mono text-xs text-accent2">{a.built}</span>
        </li>
      ))}
    </ul>
  );
}
