# APE-BOT — AI Trading Suggestions Agent

An AI-powered trading analysis agent that uses Claude Code to scan financial markets via Finnhub, discover the best opportunities, and display them in a polished React dashboard with a dark "Bloomberg Terminal" aesthetic.

> **Disclaimer**: This is for educational purposes only. It does not constitute financial advice. Always do your own research and consult a licensed financial advisor before making investment decisions.

## Architecture

```
┌─────────────────────────────────────────────────┐
│                   APE-BOT                        │
├──────────┬──────────────┬───────────────────────┤
│  Claude  │   Express    │     React + Vite      │
│  Code    │   Server     │     Dashboard         │
│  CLI     │              │                       │
│  +    ───┤  /api/       ├──  Dark Terminal UI   │
│ Finnhub  │  suggestions │     - shadcn/ui       │
│  curl    │              │     - Tailwind v4     │
│          │  JSON files  │     - Filter/Browse   │
├──────────┴──────────────┴───────────────────────┤
│              data/suggestions/                   │
│              YYYY-MM-DD.json                     │
└─────────────────────────────────────────────────┘
```

## Setup

### 1. Prerequisites

- **Claude Code CLI**: Install from https://docs.anthropic.com/en/docs/claude-code
- **Finnhub API Key**: https://finnhub.io/ (free tier works)

### 2. Install & Configure

```bash
cp .env.example .env
# Edit .env with your Finnhub API key

npm install
```

### 3. Run

```bash
# Generate suggestions (scans market news, discovers best opportunities)
# In Claude Code:
/project:generate-suggestions

# Or analyze specific symbols only:
/project:generate-suggestions AAPL,NVDA,TSLA

# Start server + UI in dev mode
npm run dev

# Or run separately:
npm run server   # Express API on :3001
npm run ui       # Vite dev server on :5173
```

## How It Works

Instead of analyzing a fixed watchlist, APE-BOT scans broad market news and economic reports to **discover** which stocks and forex pairs have the strongest catalysts right now. It then fetches detailed data for 8-12 selected symbols and generates trading suggestions.

You can override this with specific symbols: `/project:generate-suggestions AAPL,MSFT,EUR/USD`

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /api/suggestions` | List available dates |
| `GET /api/suggestions/latest` | Most recent suggestions |
| `GET /api/suggestions/:date` | Suggestions for a specific date |
| `GET /api/health` | Health check |

## Rate Limiting

The slash command sleeps 1-2 seconds between Finnhub API calls. A typical run makes ~30-40 calls, well within Finnhub's free tier limits (~60 calls/minute).

## Daily Automation

```bash
# Run manually
npm run daily

# Or add to crontab (runs at 9am ET weekdays)
0 9 * * 1-5 cd /path/to/ape-bot && bash scripts/daily-update.sh
```

The daily script uses `claude -p` for non-interactive execution.

## Tech Stack

- **Agent**: Claude Code CLI with Finnhub API (via curl)
- **Server**: Express 5, JSON file storage
- **UI**: React 19, Vite 8, Tailwind CSS v4, shadcn/ui, Lucide icons
