import "./StatsGrid.css";

const STATS = [
  {
    value: "300+",
    label: "LeetCode Problems Solved",
    description: "Problem-solving experience",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    value: "2",
    label: "Enterprise AI Workflows",
    description: "Deployed AI agents",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M9 9h6M9 12h6M9 15h3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
      </svg>
    ),
  },
  {
    value: "3",
    label: "Featured Full-Stack Projects",
    description: "Real deployed applications",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    value: "5",
    label: "Professional Certifications",
    description: "Verified learning",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

export default function StatsGrid() {
  return (
    <section className="stats-grid" aria-label="Professional statistics">
      <div className="stats-grid__container">
        <div className="stats-grid__grid">
          {STATS.map((stat) => (
            <article key={stat.label} className="stats-grid__card">
              <div className="stats-grid__icon">{stat.icon}</div>
              <div className="stats-grid__value">{stat.value}</div>
              <div className="stats-grid__label">{stat.label}</div>
              <div className="stats-grid__desc">{stat.description}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
