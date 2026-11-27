#!/usr/bin/env python3
"""Validate the expert team in .claude/agents and .claude/skills.

Checks frontmatter format, names, descriptions, skill wiring, team size and
that the roster, routing skill and CLAUDE.md mention every agent.
Run from the repository root:  python3 .claude/skills/agent-and-skill-authoring/scripts/validate_team.py
Exit code 0 = no errors (warnings may still be printed).
"""
import os, re, sys

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML is required: pip install pyyaml")

ROOT = os.getcwd()
AGENTS_DIR = os.path.join(ROOT, ".claude", "agents")
SKILLS_DIR = os.path.join(ROOT, ".claude", "skills")
NAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
KNOWN_AGENT_FIELDS = {"name", "description", "tools", "disallowedTools", "model", "permissionMode", "maxTurns",
    "autoCompactWindow", "skills", "mcpServers", "hooks", "memory", "background", "omitClaudeMd", "effort",
    "isolation", "color", "initialPrompt", "experimental"}
KNOWN_SKILL_FIELDS = {"name", "description", "when_to_use", "argument-hint", "arguments", "disable-model-invocation",
    "user-invocable", "allowed-tools", "disallowed-tools", "model", "effort", "context", "agent", "background",
    "hooks", "paths", "shell", "metadata", "license", "compatibility"}
MODELS = {"opus", "sonnet", "haiku", "fable", "inherit"}
persona_names = {}
COLORS = {"red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"}

errors, warnings = [], []
def err(m): errors.append(m)
def warn(m): warnings.append(m)

def parse(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---\n"):
        err(f"{path}: frontmatter must start on line 1 with '---'"); return None, ""
    end = text.find("\n---", 4)
    if end == -1:
        err(f"{path}: frontmatter is not closed"); return None, ""
    try:
        fm = yaml.safe_load(text[4:end]) or {}
    except yaml.YAMLError as e:
        err(f"{path}: YAML does not parse: {e}"); return None, ""
    return fm, text[end + 4:]

# ---- skills ----
skills = {}
for d in sorted(os.listdir(SKILLS_DIR)) if os.path.isdir(SKILLS_DIR) else []:
    p = os.path.join(SKILLS_DIR, d, "SKILL.md")
    if not os.path.isfile(p):
        continue
    fm, body = parse(p)
    if fm is None:
        continue
    for k in fm:
        if k not in KNOWN_SKILL_FIELDS: err(f"{p}: unknown skill field '{k}'")
    name = fm.get("name", d)
    if name != d: err(f"{p}: name '{name}' should equal folder name '{d}'")
    if not NAME_RE.match(d): err(f"{p}: folder name must be lowercase-hyphenated")
    desc = str(fm.get("description", "")).strip()
    if not desc: err(f"{p}: missing description")
    if len(desc) + len(str(fm.get("when_to_use", ""))) > 1536: err(f"{p}: description + when_to_use exceed 1536 chars")
    if "<" in desc or ">" in desc: warn(f"{p}: angle brackets in description render as &lt; &gt;")
    lines = body.count("\n")
    if lines > 500: warn(f"{p}: body has {lines} lines (keep under 500)")
    skills[d] = fm

# ---- agents ----
agents = {}
for f in sorted(os.listdir(AGENTS_DIR)) if os.path.isdir(AGENTS_DIR) else []:
    if not f.endswith(".md"):
        continue
    p = os.path.join(AGENTS_DIR, f)
    fm, body = parse(p)
    if fm is None:
        continue
    for k in fm:
        if k not in KNOWN_AGENT_FIELDS: err(f"{p}: unknown agent field '{k}' (Claude Code would silently ignore it)")
    name = fm.get("name")
    if not name: err(f"{p}: missing name"); continue
    if not NAME_RE.match(name) or len(name) > 256: err(f"{p}: invalid name '{name}'")
    if name in agents: err(f"{p}: duplicate agent name '{name}'")
    if name != f[:-3]: warn(f"{p}: file name differs from agent name '{name}'")
    if not str(fm.get("description", "")).strip(): err(f"{p}: missing description")
    if fm.get("color") and fm["color"] not in COLORS: err(f"{p}: invalid color '{fm['color']}'")
    sk = fm.get("skills") or []
    if not isinstance(sk, list): err(f"{p}: skills must be a YAML list"); sk = []
    if len(set(sk)) > 32: err(f"{p}: more than 32 preloaded skills")
    for s in sk:
        if s not in skills: err(f"{p}: preloads unknown skill '{s}'")
        elif str(skills[s].get("disable-model-invocation", "")).lower() in ("true", "yes", "on", "1"):
            err(f"{p}: preloads '{s}', which sets disable-model-invocation (blocks preloading)")
    for core in ("research-library-navigation", "web-research-verification"):
        if core not in sk: warn(f"{p}: does not preload core skill '{core}'")
    if len(body.strip()) < 200: warn(f"{p}: system prompt looks very short")
    model = str(fm.get("model", "")).strip()
    if not model: err(f"{p}: missing model (opus / sonnet / haiku)")
    elif model not in MODELS and not model.startswith("claude-"): err(f"{p}: unrecognized model '{model}'")
    if f"knowledge/{name}/" not in body: err(f"{p}: prompt does not tell the agent to read knowledge/{name}/")
    if "## Personality" not in body: err(f"{p}: missing Personality section")
    m = re.search(r"Your name is \*\*([^*]+)\*\*", body)
    if not m: err(f"{p}: missing 'Your name is **Name**'")
    else:
        if m.group(1) in persona_names: err(f"{p}: first name '{m.group(1)}' already used by {persona_names[m.group(1)]}")
        persona_names[m.group(1)] = name
    if not os.path.isfile(os.path.join(ROOT, "knowledge", name, "README.md")):
        err(f"{p}: missing knowledge/{name}/README.md")
    agents[name] = fm

# ---- team-level checks ----
n = len(agents)
if not 10 <= n <= 50: err(f"team has {n} agents; target is 10-50")
used = {s for fm in agents.values() for s in (fm.get("skills") or [])}
for s, fm in skills.items():
    if s not in used and fm.get("context") != "fork":
        warn(f"skill '{s}' is not preloaded by any agent")
for s, fm in skills.items():
    if fm.get("context") == "fork" and fm.get("agent") not in agents:
        err(f"skill '{s}' forks to unknown agent '{fm.get('agent')}'")

def must_mention(path, label):
    if not os.path.isfile(path): err(f"missing {label}: {path}"); return
    text = open(path, encoding="utf-8").read()
    for a in agents:
        if f"`{a}`" not in text and a not in text: err(f"{label} does not mention agent '{a}'")
must_mention(os.path.join(ROOT, "docs", "expert-roster.md"), "docs/expert-roster.md")
must_mention(os.path.join(ROOT, "CLAUDE.md"), "CLAUDE.md")
must_mention(os.path.join(SKILLS_DIR, "expert-routing", "SKILL.md"), "expert-routing skill")
must_mention(os.path.join(ROOT, "docs", "agent-brains.md"), "docs/agent-brains.md")
must_mention(os.path.join(ROOT, "knowledge", "README.md"), "knowledge/README.md")
if not os.path.isfile(os.path.join(ROOT, "knowledge", "shared", "README.md")): err("missing knowledge/shared/README.md")

orch = agents.get("orchestrator")
if orch:
    tools = str(orch.get("tools", ""))
    m = re.search(r"Agent\(([^)]*)\)", tools)
    allowed = {x.strip() for x in m.group(1).split(",")} if m else set()
    for a in agents:
        if a not in ("orchestrator", "agent-architect") and a not in allowed:
            err(f"orchestrator Agent(...) allowlist is missing '{a}'")
    for a in allowed:
        if a not in agents: err(f"orchestrator allowlist names unknown agent '{a}'")

print(f"Agents: {n} | Skills: {len(skills)} | Errors: {len(errors)} | Warnings: {len(warnings)}")
for e in errors: print("ERROR  ", e)
for w in warnings: print("WARNING", w)
sys.exit(1 if errors else 0)
