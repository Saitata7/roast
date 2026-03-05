# ROAST - AI Website Roaster

## Project Overview
ROAST is a web app where users paste a URL and get a brutally honest, entertaining AI-powered review of their website, landing page, or app. The roast covers design, copy, UX, performance, and overall impression.

## Tech Stack
- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS v4
- **UI Components**: shadcn/ui
- **AI**: Claude API (Anthropic SDK) for generating roasts
- **Screenshot**: Screenshotting service for capturing URLs
- **Deployment**: Vercel
- **Package Manager**: pnpm

## Project Structure
```
roast/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Landing page with URL input
│   │   ├── layout.tsx    # Root layout
│   │   ├── roast/        # Roast results page
│   │   └── api/
│   │       └── roast/    # API route for generating roasts
│   ├── components/       # React components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── url-input.tsx
│   │   ├── roast-card.tsx
│   │   └── share-button.tsx
│   ├── lib/              # Utility functions
│   │   ├── utils.ts
│   │   ├── claude.ts     # Claude API integration
│   │   └── screenshot.ts # URL screenshot capture
│   └── types/            # TypeScript types
├── public/               # Static assets
├── CLAUDE.md
├── PRD.md
└── package.json
```

## Development Commands
```bash
pnpm dev          # Start dev server
pnpm build        # Production build
pnpm lint         # Run linter
pnpm test         # Run tests
```

## Key Conventions
- Use `src/` directory for all source code
- Follow Next.js App Router patterns (server components by default)
- Use server actions or API routes for AI calls (never expose API keys client-side)
- All components use TypeScript with strict mode
- Tailwind for styling — no CSS modules or styled-components
- Keep the tone of the app fun, bold, and edgy — the UI should match the roasting personality

## Environment Variables
```
ANTHROPIC_API_KEY=       # Claude API key
SCREENSHOT_API_KEY=      # Screenshot service API key (if needed)
```

## Important Notes
- The roast should be entertaining but not harmful — roast the product, not the person
- Always stream the roast response for better UX
- Screenshot capture happens server-side
- Rate limiting should be implemented on the API route
