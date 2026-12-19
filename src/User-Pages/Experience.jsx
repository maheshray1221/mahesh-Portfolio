import React from "react";

// ---- Dynamic data — add/remove objects, grid updates automatically ----
const experiences = [
  {
    id: 1,
    role: "Data Analyst Intern",
    company: "The Boring Education",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=The%20Boring%20Education&backgroundType=gradientLinear",
    duration: "Jul 2026 — Nov 2026",
    location: "Remote",
    status: "past", // "active" | "past"
    bullets: [
      "Automated MIS reports and dashboards in Power BI (DAX) and Tableau for revenue, conversion, retention and AOV, saving 6+ hours a week.",
      "Consolidated 50K+ records from 4+ sources in SQL, Pandas and Excel, fixing duplicates and missing values to improve reporting accuracy by 25%.",
      "Analyzed customer trends and cohorts in SQL to answer ad-hoc business questions on retention and campaign performance.",
      "Presented business insights to stakeholders, who used them in customer retention and campaign targeting decisions.",
    ],
  },
  {
    id: 2,
    role: "Full Stack Developer Intern",
    company: "Parvati And Sons",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Parvati%20And%20Sons&backgroundType=gradientLinear",
    duration: "Mar 2026 — Aug 2026",
    location: "Remote",
    status: "past", // "active" | "past"
    bullets: [
      "Built and shipped full-stack features using Next.js, Node.js and TypeScript in a monorepo, deployed on Vercel + Render",
      "Implemented JWT dual-token auth with httpOnly cookies, securing session handling across the app",
      "Resolved production build failures (npm workspace type hoisting) and cross-origin cookie/CORS issues",
      "Collaborated with the team via GitHub for version control, PR reviews and access management",
    ],
  },
  // 👉 add more experience objects here — layout handles the rest
];

function initials(name) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function ExperienceCard({ exp, index }) {
  const [logoError, setLogoError] = React.useState(false);

  return (
    <article className="exp-card">
      <div className="exp-titlebar">
        <div className="exp-dots">
          <span className="dot dot-r" />
          <span className="dot dot-y" />
          <span className="dot dot-g" />
        </div>
        <span className="exp-path">
          ~/experience/{String(index + 1).padStart(2, "0")}
        </span>
        {exp.status === "active" && (
          <span className="exp-live">
            <span className="live-pulse" /> current
          </span>
        )}
      </div>

      <div className="exp-body">
        <div className="exp-head">
          <div className="exp-logo">
            {!logoError && exp.logo ? (
              <img
                src={exp.logo}
                alt={`${exp.company} logo`}
                onError={() => setLogoError(true)}
              />
            ) : (
              <span>{initials(exp.company)}</span>
            )}
          </div>
          <div className="exp-headtext">
            <h3>{exp.role}</h3>
            <p className="exp-company">{exp.company}</p>
          </div>
        </div>

        <div className="exp-meta">
          <span className="exp-duration">{exp.duration}</span>
          <span className="exp-sep">·</span>
          <span>{exp.location}</span>
        </div>

        <ul className="exp-bullets">
          {exp.bullets.map((point, i) => (
            <li key={i}>
              <span className="prompt">&gt;</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function ExperienceSection() {
  return (
    <section className="exp-section mt-15">
      <style>{`
        .exp-section {
          --bg: #0d1117;
          --panel: #12161d;
          --panel-2: #161b22;
          --border: #262c36;
          --text: #e6edf3;
          --text-dim: #8b949e;
          --accent: #7ee787;
          --accent-2: #a5a2ff;
          background: var(--bg);
          background-image:
            radial-gradient(circle at 1px 1px, #1c2129 1px, transparent 0);
          background-size: 28px 28px;
          padding: 5rem 1.5rem;
          font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
        }
        .exp-inner { max-width: 960px; margin: 0 auto; }
        .exp-eyebrow {
          font-family: ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, monospace;
          font-size: 0.75rem;
          letter-spacing: 0.15em;
          color: var(--accent);
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.6rem;
        }
        .exp-eyebrow::before { content: "//"; color: var(--text-dim); }
        .exp-title {
          font-size: clamp(1.6rem, 3vw, 2.1rem);
          font-weight: 700;
          color: var(--text);
          margin: 0 0 2.5rem 0;
          letter-spacing: -0.02em;
        }
        .exp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 1.5rem;
        }
        .exp-card {
          background: var(--panel);
          border: 1px solid var(--border);
          border-radius: 10px;
          overflow: hidden;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .exp-card:hover {
          border-color: #3b4250;
          transform: translateY(-2px);
        }
        .exp-titlebar {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.7rem 1rem;
          background: var(--panel-2);
          border-bottom: 1px solid var(--border);
        }
        .exp-dots { display: flex; gap: 6px; }
        .dot { width: 9px; height: 9px; border-radius: 50%; opacity: 0.85; }
        .dot-r { background: #f85149; }
        .dot-y { background: #d29922; }
        .dot-g { background: #3fb950; }
        .exp-path {
          font-family: ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, monospace;
          font-size: 0.72rem;
          color: var(--text-dim);
        }
        .exp-live {
          margin-left: auto;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-family: ui-monospace, monospace;
          font-size: 0.68rem;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .live-pulse {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 0 0 rgba(126,231,135,0.6);
          animation: pulse 1.8s infinite;
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(126,231,135,0.55); }
          70% { box-shadow: 0 0 0 6px rgba(126,231,135,0); }
          100% { box-shadow: 0 0 0 0 rgba(126,231,135,0); }
        }
        .exp-body { padding: 1.25rem 1.25rem 1.5rem; }
        .exp-head { display: flex; gap: 0.85rem; align-items: center; }
        .exp-logo {
          width: 44px; height: 44px; flex-shrink: 0;
          border-radius: 8px;
          overflow: hidden;
          background: #1c222b;
          border: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
        }
        .exp-logo img { width: 100%; height: 100%; object-fit: cover; }
        .exp-logo span {
          font-family: ui-monospace, monospace;
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-2);
        }
        .exp-headtext h3 {
          margin: 0;
          font-size: 1.02rem;
          font-weight: 650;
          color: var(--text);
          letter-spacing: -0.01em;
        }
        .exp-company { margin: 2px 0 0; font-size: 0.87rem; color: var(--accent-2); }
        .exp-meta {
          margin-top: 0.9rem;
          font-family: ui-monospace, "SFMono-Regular", "JetBrains Mono", Menlo, monospace;
          font-size: 0.75rem;
          color: var(--text-dim);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .exp-sep { color: #3b4250; }
        .exp-bullets {
          list-style: none;
          margin: 1rem 0 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
        }
        .exp-bullets li {
          display: flex;
          gap: 0.55rem;
          font-size: 0.87rem;
          line-height: 1.55;
          color: #c7cdd4;
        }
        .prompt {
          font-family: ui-monospace, monospace;
          color: var(--accent);
          flex-shrink: 0;
        }
      `}</style>

      <div className="exp-inner">
        
        <h2 className="exp-title">Where I've worked</h2>
        <div className="exp-grid">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
