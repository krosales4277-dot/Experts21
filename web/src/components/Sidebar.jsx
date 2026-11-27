import { useMemo, useState } from "react";

export function ModelBadge({ model }) {
  return <span className={`badge model-${model}`} title={`Runs on Claude ${model}`}>{model}</span>;
}

export default function Sidebar({ agents, selected, onSelect, open, onClose }) {
  const [filter, setFilter] = useState("");
  const orchestrator = agents.find((a) => a.slug === "orchestrator");

  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = agents.filter((a) => a.slug !== "orchestrator" && (!q ||
      [a.persona, a.role, a.slug, a.domain, a.voice, a.style].some((v) => v?.toLowerCase().includes(q))));
    const map = new Map();
    for (const a of list) map.set(a.domain, [...(map.get(a.domain) ?? []), a]);
    return [...map.entries()];
  }, [agents, filter]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`} aria-label="Experts">
      <div className="sidebar-head">
        <div className="brand">
          <img src="/favicon.svg" alt="" width="28" height="28" />
          <div>
            <strong>Experts21</strong>
            <span>Miami sourdough advisory team</span>
          </div>
        </div>
        <button className="icon-btn only-mobile" onClick={onClose} aria-label="Close menu">✕</button>
      </div>

      {orchestrator && (
        <button className={`team-btn ${selected === "team" ? "active" : ""}`} onClick={() => onSelect("team")}>
          <span className="team-title">Ask the whole team</span>
          <span className="team-sub">{orchestrator.persona} (orchestrator) picks the experts, runs them and combines one answer</span>
        </button>
      )}

      <input className="search" type="search" placeholder="Search experts…" value={filter}
        onChange={(e) => setFilter(e.target.value)} aria-label="Search experts" />

      <nav className="agent-list">
        {groups.map(([domain, list]) => (
          <section key={domain}>
            <h3>{domain}</h3>
            {list.map((a) => (
              <button key={a.slug} className={`agent-item ${selected === a.slug ? "active" : ""}`}
                onClick={() => onSelect(a.slug)} title={`${a.voice ?? ""}\n${a.style ?? ""}`}>
                <span className={`avatar c-${a.color ?? "none"}`}>{a.persona[0]}</span>
                <span className="agent-text">
                  <span className="agent-line"><strong>{a.persona}</strong><ModelBadge model={a.model} /></span>
                  <span className="agent-role">{a.role}</span>
                  <span className="agent-voice">{a.voice}</span>
                </span>
              </button>
            ))}
          </section>
        ))}
        {!groups.length && <p className="muted pad">No expert matches “{filter}”.</p>}
      </nav>
    </aside>
  );
}
