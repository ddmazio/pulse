# PULSE prototype

The clickable prototype of PULSE. Next.js and shadcn/ui. Live at [cmu-microseguros.vercel.app](https://cmu-microseguros.vercel.app/s/01-1).

For the project overview, see the [root README](../README.md).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run check   # lint, typecheck and build. Run it before every pull request.
```

The assistant screens call a local Ollama model (`OLLAMA_URL`, `OLLAMA_MODEL`, default `llama3.2:1b`). Everything else works without it.

## Routes

| Route | What it shows |
| --- | --- |
| `/` | Opens screen 01.1 |
| `/s/<id>` | One screen, for example `/s/06-1` |
| `/screens` | Every screen, grouped by flow |
| `/design-system` | Tokens and PULSE components |
| `/quote/<sport>/<minutes>` | Quote pages |

## Where things are

| Path | What's there |
| --- | --- |
| `screens/f01` to `screens/f13` | One folder per flow. Files are named by screen ID, for example `06-1-quote.tsx`. |
| `components/pulse/` | PULSE components (buttons, cards, chips, the slide to turn on, hold to stop). |
| `components/ui/` | shadcn/ui base components. |
| `lib/pricing.ts`, `lib/price.ts` | The price rule and the one price function every screen uses. The logic is written up in [docs/pricing.md](../docs/pricing.md). |
| `app/globals.css` | Design tokens. |

## Adding a shadcn component

```bash
npx shadcn@latest add button
```
