import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ModelBadge } from "./Sidebar.jsx";

const md = (text) => <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown>;

function formatBytes(n) {
  if (n > 1e6) return `${(n / 1e6).toFixed(1)} MB`;
  if (n > 1e3) return `${Math.round(n / 1e3)} KB`;
  return `${n} B`;
}

function Header({ agent, team, onClear, onMenu, hasMessages }) {
  return (
    <header className="chat-head">
      <button className="icon-btn only-mobile" onClick={onMenu} aria-label="Open experts menu">☰</button>
      <div className="chat-head-main">
        {team ? (
          <>
            <h2>Ask the whole team</h2>
            <p className="muted">
              {agent.persona} ({agent.role}, <ModelBadge model={agent.model} />) routes your question to the right experts,
              runs them in parallel and combines their reports into one answer. Team answers take one to a few minutes.
            </p>
          </>
        ) : (
          <>
            <h2>
              <span className={`avatar lg c-${agent.color ?? "none"}`}>{agent.persona[0]}</span>
              {agent.persona} <span className="muted thin">· {agent.role}</span> <ModelBadge model={agent.model} />
            </h2>
            <p className="persona"><strong>Voice:</strong> {agent.voice} <strong>Working style:</strong> {agent.style}</p>
            <details className="kb">
              <summary>{agent.knowledge.length} knowledge files · {agent.skills.length} skills · {agent.primaryDocs.length} research docs</summary>
              <ul>
                {agent.knowledge.map((k) => (
                  <li key={k.path}><code>{k.path}</code> <span className="muted">{formatBytes(k.bytes)}{k.note ? ` · ${k.note}` : ""}</span></li>
                ))}
                {agent.primaryDocs.map((d) => <li key={d}><code>{d}</code> <span className="muted">research</span></li>)}
              </ul>
              <p className="muted small">Skills: {agent.skills.join(", ")}</p>
            </details>
          </>
        )}
      </div>
      {hasMessages && <button className="ghost" onClick={onClear}>Clear chat</button>}
    </header>
  );
}

function TeamProgress({ job }) {
  if (!job) return null;
  return (
    <div className="team-progress">
      {job.framing && <p className="muted small"><strong>Framing:</strong> {job.framing}</p>}
      <ol className="steps">
        {job.steps?.map((s, i) => <li key={i}>{s.label}</li>)}
      </ol>
      {job.experts?.length > 0 && (
        <div className="expert-reports">
          {job.experts.map((e) => (
            <details key={e.agent} className={`report ${e.status}`}>
              <summary>
                <span className={`dot ${e.status}`} aria-hidden="true" />
                <strong>{e.persona}</strong> <span className="muted">({e.agent})</span>{" "}
                <span className="muted small">{e.status === "running" ? "working…" : e.status === "done" ? "report ready" : "failed"}</span>
              </summary>
              <p className="muted small"><strong>Why:</strong> {e.why}</p>
              <p className="muted small"><strong>Brief:</strong> {e.brief}</p>
              <div className="md">{e.text ? md(e.text) : <p className="muted">Waiting for the first words…</p>}</div>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}

function Message({ m, agent }) {
  if (m.role === "user") return <div className="msg user"><div className="bubble">{m.content}</div></div>;
  const pending = m.status === "running" || m.status === "starting";
  return (
    <div className="msg assistant">
      <div className="who">
        <span className={`avatar c-${agent.color ?? "none"}`}>{agent.persona[0]}</span>
        <strong>{agent.persona}</strong>
        {pending && <span className="typing" aria-label="working"><i /><i /><i /></span>}
      </div>
      {m.mode === "team" && <TeamProgress job={m.job} />}
      {m.error ? (
        <div className="error">{m.error}</div>
      ) : (
        <div className="md">{m.content ? md(m.content) : pending && m.mode !== "team" ? <p className="muted">Thinking…</p> : null}</div>
      )}
    </div>
  );
}

export default function ChatWindow({ agent, team, messages, busy, locked, onSend, onStop, onClear, onMenu }) {
  const [draft, setDraft] = useState("");
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages]);

  const submit = (e) => {
    e?.preventDefault();
    const text = draft.trim();
    if (!text || locked) return;
    onSend(text);
    setDraft("");
  };

  return (
    <main className="chat">
      <Header agent={agent} team={team} onClear={onClear} onMenu={onMenu} hasMessages={messages.length > 0} />
      <div className="messages" aria-live="polite">
        {messages.length === 0 && (
          <div className="empty">
            <p>{team ? "Ask a question that spans several areas, for example:" : `Ask ${agent.persona} (${agent.role}) anything. For example:`}</p>
            <ul>
              {(team
                ? ["Can we afford a 1,600 sq ft space in Coral Gables at $55/sq ft NNN, and what permits stand between us and opening?",
                   "Lay out a 12-month plan from a cottage-food pop-up to a storefront."]
                : [`What should I know first, ${agent.persona}?`, "What information do you need from me to give a better answer?"]
              ).map((s) => <li key={s}><button className="link" onClick={() => setDraft(s)}>{s}</button></li>)}
            </ul>
          </div>
        )}
        {messages.map((m, i) => <Message key={i} m={m} agent={agent} />)}
        <div ref={endRef} />
      </div>
      <form className="composer" onSubmit={submit}>
        <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={2}
          placeholder={team ? "Ask the whole team…" : `Message ${agent.persona}…`}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) submit(e); }} aria-label="Your message" />
        {busy ? <button type="button" className="secondary" onClick={onStop}>Stop</button>
              : <button type="submit" disabled={!draft.trim() || locked} title={locked ? "Another expert is still answering" : undefined}>Send</button>}
      </form>
    </main>
  );
}
