<div align="center">

# PHOENIX AI — Automated Penetration Tester

**Rise. Scan. Prove. Fix.**

Self-hosted, LLM-driven autonomous penetration testing with evidence-backed findings.

[![License](https://img.shields.io/github/license/AshwinSelvaraj-19/PHOENIX-AI?color=6b34db)](LICENSE)
[![Discord](https://img.shields.io/badge/Discord-Heaven%20Society-5865F2?logo=discord&logoColor=white)](https://discord.com/invite/vpEEbcHrHQ)

⭐ **Star this repo** if PHOENIX AI helps you — it motivates further development!

Join the **Heaven Society** Discord: https://discord.com/invite/vpEEbcHrHQ

</div>

---

> **Attribution:** PHOENIX AI is a rebranded fork of ARTEX (https://github.com/BaaRai/ARTEX), used and modified under AGPL-3.0. The underlying ARTEX codebase was written by the ARTEX authors and contributors (community continuation of Autumn-27/ARTEX), not by Ashwin. See [PHOENIX-REBRAND.md](PHOENIX-REBRAND.md) and [LICENSE](LICENSE). Internal identifiers (Go module path, `ARTEX_*` env vars, Docker service names) remain ARTEX for compatibility.

PHOENIX AI is a self-hosted, LLM-driven penetration testing platform. A planner splits a goal into intents, workers execute them with real tools, and results are written back into two linked graphs: one for what you know about the target, one for how the test is progressing. Every finding can carry the captured request and response that justify it, and every autonomous action passes through scope rules, approval gates and budgets.

- **It explores, it doesn't chat.** Goal decomposition, intent dispatch, worker execution and write-back form a closed loop.
- **Two graphs, one audit trail.** Asset graph + exploration graph, linked by anchors.
- **Findings with evidence.** Recording MITM proxy and browser extension capture real traffic tied to each finding.
- **Autonomy with brakes.** Human-in-the-loop approvals, scope/deny gates, token and turn budgets.
- **Self-hosted and model-agnostic.** One Go binary with the Next.js UI embedded, PostgreSQL, your own OpenAI-compatible endpoint (e.g. TokenRouter DeepSeek) or a local Ollama.

**Safety:** use only on systems you own or have written permission to test (labs such as DVWA/WebGoat). Unauthorized testing is illegal.

## Quick start (Docker)

```bash
git clone https://github.com/AshwinSelvaraj-19/PHOENIX-AI.git
cd PHOENIX-AI
cp .env.example .env   # set POSTGRES_PASSWORD, ARTEX_RUNNER_TOKEN (and optionally an LLM key)
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose up -d
```

Open **http://localhost:8787**. On first visit `/setup` asks for the one-time setup token printed at startup:

```bash
docker compose logs artex | grep "Setup token"
```

On Docker Desktop (Windows/macOS) add the overlay: `docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d`. Full details: [INSTALL.md](INSTALL.md) (upstream ARTEX install guide; service/env names unchanged).

## Windows (Docker Desktop)

PowerShell, with Docker Desktop running:

```powershell
git clone https://github.com/AshwinSelvaraj-19/PHOENIX-AI.git
cd PHOENIX-AI
Copy-Item .env.example .env   # then edit .env: set POSTGRES_PASSWORD and ARTEX_RUNNER_TOKEN
docker compose build artex artex-runner
docker compose --profile build-only build artex-worker artex-egress-proxy
docker compose -f docker-compose.yml -f docker-compose.desktop.yml up -d
docker compose -f docker-compose.yml -f docker-compose.desktop.yml logs artex | Select-String "Setup token"
```

The Desktop overlay (`docker-compose.desktop.yml`) is required on Windows/macOS, otherwise the
panel container can restart-loop on the isolation self-test. Use the same `-f` pair for later
`logs`/`down` commands. Open **http://localhost:8787**, paste the one-time setup token from the
log, then set the console password (login username stays `ARTEX`, an internal identifier).

## LLM: TokenRouter DeepSeek (free model)

PHOENIX AI supports any OpenAI-compatible endpoint. For TokenRouter's free DeepSeek model, set
in `.env` (key stays in `.env`/UI settings only — never commit it):

```bash
ARTEX_LLM_PROVIDER=openai
ARTEX_LLM_BASE_URL=https://api.tokenrouter.com/v1
ARTEX_LLM_MODEL=deepseek/deepseek-v4.1-flash-1214-free
OPENAI_API_KEY=<your TokenRouter key>
```

Or configure it after first login in **System → LLM**: provider OpenAI-compatible, base URL
`https://api.tokenrouter.com/v1`, model `deepseek/deepseek-v4.1-flash-1214-free`, your key.
Recreate the panel container after `.env` edits (`docker compose ... up -d`); a plain restart
keeps the old environment.

## Documentation

Upstream ARTEX documentation in this repo still applies: [INSTALL.md](INSTALL.md) · [SECURITY.md](SECURITY.md) · `docs/`.

## License

AGPL-3.0 — see [LICENSE](LICENSE). PHOENIX AI is a rebranded fork of [ARTEX](https://github.com/BaaRai/ARTEX); modified versions, including network-hosted ones, must remain open source under AGPL-3.0 with complete corresponding source.

---

⭐ Star the repo · 💬 Heaven Society Discord: https://discord.com/invite/vpEEbcHrHQ
