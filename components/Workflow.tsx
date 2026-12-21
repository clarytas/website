// A row of connected steps with a light pulse travelling along the line between them.
// Used instead of numbered blocks (01 / 02 / 03). On phones the steps stack vertically.
type Step = { title: string; text: string; icon: keyof typeof ICONS };

const ICONS = {
  search: <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.5-4.5" />,
  link: <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />,
  check: <path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6zM8.5 12l2.5 2.5 4.5-5" />,
  doc: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4" />,
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" />,
  user: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />,
  gear: <path d="M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />,
  grow: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
};

export default function Workflow({ steps, label }: { steps: Step[]; label: string }) {
  return (
    <ol className="wf" aria-label={label} style={{ ["--n" as string]: steps.length }}>
      <span className="wf-line" aria-hidden="true">
        <span className="wf-pulse" />
      </span>
      {steps.map((s, i) => (
        <li key={s.title} className="wf-step" style={{ ["--i" as string]: i }}>
          <span className="wf-node" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              {ICONS[s.icon]}
            </svg>
          </span>
          <b className="wf-title">{s.title}</b>
          <span className="wf-text">{s.text}</span>
        </li>
      ))}
    </ol>
  );
}
