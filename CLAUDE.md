# Claude Code — Plugin & Tool Reference

> Drop this file in your project root. Claude Code reads it automatically at the start of every session.

## Recommended Plugins to Install

Run these in Claude Code before starting work on this project:

```
/plugin install frontend-design@claude-plugins-official
/plugin install security-guidance@claude-plugins-official
/plugin install superpowers@claude-plugins-official
```

---

## Top Claude Code Plugins (Ranked by Stars / Installs)

### 🏆 #1 — Repomix (237k ★)
**Repo:** https://github.com/yamadashy/repomix
**What it does:** Packs your entire repo into a single AI-readable file. Eliminates multi-file copy-paste.
**When to use:** Before handing a large codebase to Claude for analysis or refactoring.
```bash
npx repomix          # pack current folder
npx repomix --remote https://github.com/user/repo   # pack any GitHub repo
```

---

### 🥈 #2 — awesome-claude-code (43.4k ★)
**Repo:** https://github.com/hesreallyhim/awesome-claude-code
**What it does:** Master curated list of skills, hooks, slash commands, agent frameworks, and plugins.
**When to use:** Discovering new tools to add to your Claude Code setup.

---

### 🎨 #3 — frontend-design (96k+ installs)
**Type:** Anthropic Official Skill
**Install:** `/plugin install frontend-design@claude-plugins-official`
**What it does:** Steers Claude toward production-quality UI — intentional typography, proper color systems, no AI-slop aesthetics.
**When to use:** Any web design, landing page, dashboard, or component work.

---

### 📚 #4 — awesome-claude-skills (55k ★)
**Repo:** https://github.com/ComposioHQ/awesome-claude-plugins
**What it does:** Skill list covering PDFs, Excel, Word, slides, brand voice, and SaaS integrations.
**When to use:** Working with documents or integrating external services.

---

### ⚡ #5 — Superpowers (22.4k ★)
**Type:** Anthropic Official
**Install:** `/plugin install superpowers@claude-plugins-official`
**What it does:** Structured lifecycle planning — brainstorming → spec → TDD → code review.
**When to use:** Starting a new feature. Forces a plan before any code is written.

---

### 📄 #6 — Context7 (71.8k ★)
**Repo:** https://github.com/upstash/context7
**Type:** MCP Server
**What it does:** Injects real-time docs for Tailwind CSS 4, React 19, Next.js 15, Vite, etc. Stops Claude hallucinating deprecated APIs.
**When to use:** Any modern web framework project.
**Setup:**
```json
// .claude/mcp.json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp@latest"]
    }
  }
}
```

---

### 🎭 #7 — Playwright MCP (28.1k installs)
**Repo:** https://github.com/microsoft/playwright-mcp
**Type:** MCP Server
**What it does:** Gives Claude a live Chrome browser it can control — click, type, screenshot, debug.
**When to use:** UI testing, scraping, or verifying that your web app actually works.

---

### 🔍 #8 — claude-context / Semantic Search (10.6k ★ trending)
**Repo:** https://github.com/zilliztech/claude-context
**Type:** MCP Server
**What it does:** BM25 + vector search over your codebase. Claude finds the right files without exploding the context window.
**When to use:** Large codebases where Claude keeps reading the wrong files.

---

## Useful Slash Commands Cheatsheet

| Command | When to use |
|---|---|
| `/init` | First time in a new project — builds CLAUDE.md memory |
| `/clear` | Context is messy or Claude is confused |
| `/compact` | Context window is filling up (long sessions) |
| `/usage` | Check token usage |
| `/mcp` | List connected MCP servers |
| `Shift+Tab` | Toggle plan mode — ALWAYS plan before coding |

---

## Prompt Patterns That Work

### Start a new feature
```
I want to build [X]. First explore the codebase structure,
then write a brief spec before touching any code.
```

### Debug a problem
```
This is broken: [paste error]. Think carefully about root cause
before changing anything. Show me what you find first.
```

### Refactor safely
```
Refactor [X] for readability. Do NOT change behavior.
Run existing tests after each change.
```

### For RAG / ML projects
```
Read the pipeline in /src, understand the data flow,
then suggest how to add [feature] without breaking existing tests.
Output a diff first, not the full file.
```

---

## Resources
- Official docs: https://code.claude.com/docs
- Plugin marketplace: https://code.claude.com/docs/en/plugins
- Community: https://github.com/hesreallyhim/awesome-claude-code
- MCP servers: https://www.builder.io/blog/best-mcp-servers-2026
