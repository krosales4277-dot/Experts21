import { useEffect, useRef, useState } from "react";
import data from "./generated/agents.json";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import { getHealth, runJob } from "./api.js";

const STORAGE_KEY = "experts21.conversations.v1";
const CODE_KEY = "experts21.accessCode";
const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const persist = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } };

export default function App() {
  const agents = data.agents;
  const bySlug = Object.fromEntries(agents.map((a) => [a.slug, a]));
  const [selected, setSelected] = useState("team");
  const [convos, setConvos] = useState(() => load(STORAGE_KEY, {}));
  const [busy, setBusy] = useState(null);           // conversation key currently running
  const [health, setHealth] = useState(undefined);
  const [accessCode, setAccessCode] = useState(() => load(CODE_KEY, ""));
  const [menuOpen, setMenuOpen] = useState(false);
  const abortRef = useRef(null);

  useEffect(() => { getHealth().then(setHealth); }, []);
  useEffect(() => { persist(STORAGE_KEY, convos); }, [convos]);
  useEffect(() => { persist(CODE_KEY, accessCode); }, [accessCode]);

  const team = selected === "team";
  const agent = team ? bySlug.orchestrator : bySlug[selected];
  const messages = convos[selected] ?? [];

  const update = (key, fn) => setConvos((c) => ({ ...c, [key]: fn(c[key] ?? []) }));
  const patchLast = (key, patch) => update(key, (list) => list.map((m, i) => (i === list.length - 1 ? { ...m, ...patch } : m)));

  async function send(text) {
    const key = selected;
    const history = convos[key] ?? [];
    const payload = team
      ? { mode: "team", question: text,
          history: history.filter((m) => m.role === "assistant" && m.content && !m.error)
            .map((m) => ({ question: m.question, answer: m.content })) }
      : { mode: "agent", agent: key,
          messages: [...history.filter((m) => !m.error && m.content).map(({ role, content }) => ({ role, content })),
                     { role: "user", content: text }] };

    update(key, (list) => [...list, { role: "user", content: text },
      { role: "assistant", mode: team ? "team" : "agent", question: text, content: "", status: "starting" }]);
    setBusy(key);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const job = await runJob(payload, {
        accessCode, signal: controller.signal,
        onUpdate: (j) => patchLast(key, { content: j.text, status: j.status, job: j, error: j.error }),
      });
      patchLast(key, { content: job.text, status: job.status, job, error: job.error });
    } catch (err) {
      patchLast(key, { status: "error", error: err.name === "AbortError" ? "Stopped. The server may still finish in the background." : err.message });
    } finally {
      setBusy(null);
      abortRef.current = null;
    }
  }

  const select = (key) => { setSelected(key); setMenuOpen(false); };

  return (
    <div className="app">
      <Sidebar agents={agents} selected={selected} onSelect={select} open={menuOpen} onClose={() => setMenuOpen(false)} />
      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}
      <div className="main">
        {health === null && (
          <div className="banner warn">The API functions aren't reachable. Run the app with <code>netlify dev</code>, or deploy it to Netlify (see the README).</div>
        )}
        {health && !health.apiKeyConfigured && (
          <div className="banner warn">ANTHROPIC_API_KEY isn't set on the server. Add it in Netlify under Site configuration → Environment variables, then redeploy.</div>
        )}
        {health?.accessCodeRequired && (
          <div className="banner">
            <label>Access code <input type="password" value={accessCode} onChange={(e) => setAccessCode(e.target.value)} placeholder="Enter the site's access code" /></label>
          </div>
        )}
        <ChatWindow
          key={selected}
          agent={agent}
          team={team}
          messages={messages}
          busy={busy === selected}
          locked={busy !== null}
          onSend={send}
          onStop={() => abortRef.current?.abort()}
          onClear={() => setConvos((c) => ({ ...c, [selected]: [] }))}
          onMenu={() => setMenuOpen(true)}
        />
      </div>
    </div>
  );
}
