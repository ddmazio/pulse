# PULSE

Accident insurance you switch on for one workout, sold in 30-minute slots, that switches itself off.

**[Open the prototype](https://pulse-nu-mocha.vercel.app/s/01-1)**

A group project by Ellen Damazio, Marta Casal and Nelson Delicado for the Advanced Program in AI for User Experience Design, CMU Portugal Academy (October to December 2026).

## How it works

- **The price comes first.** Pick a sport and a time and see the most you can pay, before creating an account.
- **30-minute slots, up to 4 hours, paid up front.** The first 30 minutes are always charged. Unused minutes after that come back as credit, with no expiry date. Credit from a session with a claim is on hold until the decision.
- **Covered means blue.** While cover is on, the whole screen turns blue, with the time left in a white ring and SOS always in reach.
- **Each sport has its own ground.** The colour and lines of the place it's played on: grass, track, trail, sea. Timers, the watch and error states stay neutral.
- **On the wrist too.** The watch flow (08.5) covers a whole session, from choosing the activity to the summary.

The design lives in [Figma](https://www.figma.com/design/warsHXGqZvbd8FkGduFS7l/PULSE?node-id=36-536). Text is set in Geist, titles in GCMOX.

## What's in this repo

| Folder | What it is |
| --- | --- |
| [`app/`](app/) | The PULSE prototype. Next.js and shadcn/ui. Every screen lives at `/s/<id>`, the full list at `/screens`, the design system at `/design-system`. Deployed on Vercel. |
| [`Vault/`](Vault/) | Obsidian vault for the design process: specs (design system tokens, information architecture, product requirements), proofs of concept, the AI agents' rules and the handoff specs. |
| [`Proto-personas/`](Proto-personas/) | Earlier research phase: synthetic personas, journeys, pain points and survey results, in European Portuguese. A second Next.js app, published at [martacasal.github.io/cmu-microseguros](https://martacasal.github.io/cmu-microseguros/). |
| [`my-labs/`](my-labs/) | Personal class lab exercises, one folder per person (`ellen/`, `marta/`). Early pricing experiments in Python and HTML. |
| [`docs/`](docs/) | [How we calculated the price](docs/pricing.md). |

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

- Ellen Damazio
- Marta Casal
- Nelson Delicado

## How we used AI: "AI checks, people decide"

AI agents work from rules written in this repo, so anyone can read what they are told to do.

- **The orchestrator** ([`Vault/Skills/ui-orchestrator.md`](Vault/Skills/ui-orchestrator.md)) takes each screen through structure ([`ia-structure`](Vault/Skills/ia-structure.md)), style ([`ui-design`](Vault/Skills/ui-design.md)) and audit.
- **Three read-only auditors** check the screen and change nothing:
  - [`ds-linter`](Vault/Skills/Subagents/ds-linter.md): design system tokens.
  - [`ia-auditor`](Vault/Skills/Subagents/ia-auditor.md): information architecture.
  - [`uxai-auditor`](Vault/Skills/Subagents/uxai-auditor.md): UX and human-AI interaction heuristics.
- **The team decides.** The AI approves nothing. We read the reports and pick what to fix.

The shared rules for the vault are in [`Vault/CLAUDE.md`](Vault/CLAUDE.md). Repo guardrails (lint on every edit in `app/`) are in [`.claude/settings.json`](.claude/settings.json).

## Status

This is an academic prototype.

- **Not tested with users yet.** No usability tests have been run.
- **No insurer partnership.** Allianz appears in the prototype only as an example of an issuing insurer.
- **Prices are placeholders.** Base rate, risk factors and condition factors are not based on claims data. See [docs/pricing.md](docs/pricing.md) for the logic and its open questions.
- **Personas are synthetic.** They come from desk research and a survey (see [`Proto-personas/`](Proto-personas/)).
