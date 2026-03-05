# ROAST

Your website needs therapy. We provide the diagnosis.

Paste any URL. Get a brutally honest AI review of your website's design, copy, UX, and everything in between. No sugar-coating.

## Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Framer Motion for animations
- Groq API (Llama 4 Scout vision) for AI roasts
- Microlink for screenshot capture

## Getting Started

```bash
# Install dependencies
pnpm install

# Add your Groq API key
cp .env.example .env.local
# Edit .env.local with your key

# Run dev server
pnpm dev
```

Open http://localhost:3000

## How It Works

1. User pastes a URL
2. Server captures a screenshot via Microlink
3. Screenshot + URL sent to Llama 4 Scout (vision model) via Groq
4. AI streams back a brutally honest roast with scores
5. Results display with animated score gauges

## Deploy

```bash
pnpm build
```

Deploy to Vercel — set `GROQ_API_KEY` in environment variables.
