# PULSE

Accident insurance you switch on for one workout, priced by the half hour, that switches itself off.

**[Open the live prototype](https://cmu-microseguros.vercel.app/s/01-1)** | [Design system](https://cmu-microseguros.vercel.app/design-system) | [Research site (personas and journeys)](https://ddmazio.github.io/cmu-personas/)

![Three PULSE screens: Turn on, Quote and Active session](docs/images/pulse-screens.png)

*Handoff screens for the Turn on flow. Amounts show as placeholders (€X.XX).*

Group project for the Advanced Program in AI for User Experience Design, CMU Portugal Academy. October to December 2026, 9 weeks.

## What's in this repo

| Folder | What it is |
| --- | --- |
| [`app/`](app/) | The PULSE prototype. Next.js and shadcn/ui. Every screen lives at `/s/<id>`, the full list at `/screens`, the design system at `/design-system`. Deployed on Vercel. |
| [`Vault/`](Vault/) | Obsidian vault for the design process: specs (design system tokens, information architecture, product requirements), proofs of concept, the AI agents' rules and the handoff specs. |
| [`Proto-personas/`](Proto-personas/) | Earlier research phase: synthetic personas, journeys, pain points and survey results, in European Portuguese. A second Next.js app, published at [ddmazio.github.io/cmu-personas](https://ddmazio.github.io/cmu-personas/). |
| [`my-labs/`](my-labs/) | Personal class lab exercises, one folder per person (`ellen/`, `marta/`). Early pricing experiments in Python and HTML. |
| [`docs/`](docs/) | [How we calculated the price](docs/pricing.md), and the images for this README. |

## Run it locally

You need Node.js 20 or later.

```bash
cd app
npm install
npm run dev
```

Open http://localhost:3000. The root opens screen 01.1. `/screens` lists every screen.

The in-app assistant calls a local [Ollama](https://ollama.com) model (`llama3.2:1b` by default, set with `OLLAMA_URL` and `OLLAMA_MODEL`). The rest of the prototype works without it.

Before you open a pull request, run `npm run check` in `app/`. It runs lint, typecheck and build.

The research site runs the same way from `Proto-personas/`. Its chat uses mock answers unless you add an API key (see `.env.example`).

## Team

| Person | Role |
| --- | --- |
| Ellen Damazio | [CONFIRM: role] |
| Marta Casal | [CONFIRM: role] |
| Nelson Delicado | [CONFIRM: role] |

## How we used AI: "AI checks, people decide"

AI agents work from rules written in this repo, so anyone can read what they are told to do.

- **The orchestrator** ([`Vault/Skills/ui-orchestrator.md`](Vault/Skills/ui-orchestrator.md)) takes each screen through structure ([`ia-structure`](Vault/Skills/ia-structure.md)), style ([`ui-design`](Vault/Skills/ui-design.md)) and audit.
- **Three read-only auditors** check the screen and change nothing:
  - [`ds-linter`](Vault/Skills/Subagents/ds-linter.md): design system tokens.
  - [`ia-auditor`](Vault/Skills/Subagents/ia-auditor.md): information architecture.
  - [`uxai-auditor`](Vault/Skills/Subagents/uxai-auditor.md): UX and human-AI interaction heuristics.
- **The team decides.** The AI approves nothing. We read the reports and pick what to fix. Example: [PR #32](https://github.com/martacasal/cmu-microseguros/pull/32), a round of UX audit fixes.

The shared rules for the vault are in [`Vault/CLAUDE.md`](Vault/CLAUDE.md). Repo guardrails (lint on every edit in `app/`) are in [`.claude/settings.json`](.claude/settings.json).

## Status

This is an academic prototype.

- **Not tested with users yet.** No usability tests have been run.
- **No insurer partnership.** Allianz appears in the prototype only as an example of an issuing insurer.
- **Prices are placeholders.** Base rate, risk factors and condition factors are not based on claims data. See [docs/pricing.md](docs/pricing.md) for the logic and its open questions.
- **Personas are synthetic.** They come from desk research and a survey (see [`Proto-personas/`](Proto-personas/)).

The product was called "Pulso" in early research and specs. It is PULSE everywhere now.
