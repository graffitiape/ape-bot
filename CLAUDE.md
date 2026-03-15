# APE-BOT

AI-powered trading suggestions dashboard. Educational purposes only.

## Data Flow

1. `/project:generate-suggestions` slash command scans market news, discovers best opportunities, fetches Finnhub data via `curl`, and writes JSON
2. Vite dev server serves the JSON files via a custom plugin (`vite.config.ts`)
3. React dashboard (`src/`) fetches from `/api/suggestions` and renders suggestions

## Key Locations

- `data/suggestions/YYYY-MM-DD.json` — daily output files (gitignored)
- `vite.config.ts` — Vite config with suggestions API plugin
- `src/types.ts` — TypeScript interfaces defining the JSON schema (source of truth)
- `src/` — React frontend
- `.env` — contains `FINNHUB_API_KEY`

## JSON Schema

The output JSON must match the `SuggestionsData` interface in `src/types.ts`. Each suggestion has: symbol, asset_type, direction, confidence, timeframe, current_price, key_levels, reasoning, suggested_action, news_sources.

## Running

- `npm run dev` — starts Vite dev server (serves UI + JSON API)
- `npm run daily` — non-interactive daily generation via `claude -p`
