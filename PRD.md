# ROAST - Product Requirements Document

## 1. Executive Summary

**Product Name:** ROAST
**Tagline:** "Your website needs therapy. We provide the diagnosis."
**Category:** Developer/Marketing Tool + Entertainment
**Target Launch:** MVP in 2-3 weeks

ROAST is a web application that provides brutally honest, AI-powered reviews of websites, landing pages, and web apps. Users paste a URL, and the AI delivers a savage yet constructive roast covering design, copywriting, UX, performance, and overall impression.

## 2. Problem Statement

### The Problem
- Founders, designers, and marketers often operate in echo chambers where everyone says their site "looks great"
- Professional UX audits cost $2,000-$10,000+ and take weeks
- Existing feedback tools (hotjar, usertesting) are data-driven but lack opinionated, actionable critique
- People don't know what they don't know about their web presence

### The Insight
People crave honest feedback but rarely get it. Wrapping brutal honesty in humor makes it palatable, shareable, and viral. A roast format gives permission to be blunt in a way a "feedback tool" never could.

## 3. Target Users

### Primary
- **Indie hackers & solo founders** launching MVPs — want quick, honest feedback before sharing widely
- **Marketers & growth teams** optimizing landing pages — need a fresh, unbiased eye
- **Designers** stress-testing their work — want to find blind spots

### Secondary
- **Agencies** roasting competitor sites for pitches
- **Content creators** generating entertaining content from roasts
- **Anyone** curious about how their site stacks up

## 4. Core User Flow

```
1. User lands on roast.dev (bold, edgy landing page)
2. Pastes a URL into the input field
3. Clicks "Roast This Site" (or press Enter)
4. Loading state: shows screenshot being captured + witty waiting messages
5. AI roast streams in with the screenshot displayed alongside
6. User reads their roast (categorized sections with scores)
7. User can share the roast via link, or download as image
8. Optional: "Roast Another" to try more URLs
```

## 5. Feature Requirements

### MVP (Week 1-2)

#### F1: URL Input & Validation
- Single URL input field, prominently centered
- URL validation (check format, reachability)
- Support for any public URL (no auth-required pages)
- Auto-prepend https:// if missing

#### F2: Screenshot Capture
- Server-side screenshot of the submitted URL
- Capture full viewport (1280x800 desktop)
- Timeout handling for slow/unreachable sites
- Cache screenshots to avoid redundant captures

#### F3: AI Roast Generation
- Send screenshot + URL to Claude API
- Structured roast covering these categories:
  - **First Impression** (0-10): What hits you in the first 3 seconds
  - **Design & Aesthetics** (0-10): Visual design, typography, colors, spacing
  - **Copy & Messaging** (0-10): Headlines, CTAs, clarity, tone
  - **UX & Navigation** (0-10): Layout, flow, intuitiveness
  - **Trust & Credibility** (0-10): Social proof, professionalism, legitimacy
  - **Overall Verdict**: A final savage summary + one genuine compliment
- Personality: Brutally honest, witty, specific (not generic), uses analogies and pop culture references
- Stream the response for real-time display

#### F4: Results Display
- Screenshot displayed prominently
- Roast sections with individual scores and commentary
- Overall score (aggregate)
- Animated score reveals
- "Roast Another" CTA

#### F5: Landing Page
- Bold, attention-grabbing design
- Example roasts to show the product's personality
- Single CTA: paste your URL

### Post-MVP (Week 3+)

#### F6: Shareable Roast Links
- Each roast gets a unique URL (e.g., roast.dev/r/abc123)
- OG meta tags for social sharing previews
- "Share Your Roast" button

#### F7: Roast Image Generation
- Generate a shareable image/card of the roast summary
- Optimized for Twitter/X and LinkedIn sharing

#### F8: Mobile Roast
- Option to capture mobile viewport
- Compare desktop vs mobile roast

#### F9: Roast History
- Show recent public roasts on the homepage
- "Wall of Shame" — worst scoring sites (opt-in)
- "Hall of Fame" — highest scoring sites

#### F10: Rate Limiting & Abuse Prevention
- Rate limit by IP (5 roasts/hour free)
- CAPTCHA on excessive usage
- Block malicious/NSFW URLs

## 6. Competitive Landscape

### Existing Website Analysis Tools

| Tool | Category | What It Does | Pricing | Why ROAST Wins |
|------|----------|-------------|---------|---------------|
| **Google Lighthouse / PageSpeed Insights** | Performance | Automated performance, accessibility, SEO audits | Free | Dry technical scores. Nobody shares their Lighthouse report on Twitter. |
| **Hotjar / FullStory / Microsoft Clarity** | User Behavior | Heatmaps, session recordings, user journey analytics | Free-$150+/mo | Data-driven, requires traffic first. No opinions, no personality. |
| **SEMrush / Ahrefs / Moz** | SEO | Keyword rankings, backlink analysis, site audits | $100-400+/mo | SEO-focused only. Doesn't touch design, copy quality, or UX feel. |
| **UserTesting / Maze** | User Research | Paid human testers give feedback on flows | $100-300+/test | Expensive, slow (days), formal. No entertainment value. |
| **Screaming Frog** | Technical SEO | Full site crawl for broken links, metadata, structure | Free-$259/yr | Developer tool. Non-technical founders can't interpret the output. |
| **WebAIM / axe / WAVE** | Accessibility | WCAG compliance checking | Free-paid | Single dimension (a11y). Doesn't review design, copy, or trust. |
| **Nibbler / HubSpot Website Grader** | General Audit | Basic multi-category website scores | Free | Generic, surface-level, boring reports nobody reads twice. |
| **BuiltWith / Wappalyzer** | Tech Stack | Detects technologies used on a site | Free-paid | Tells you WHAT was used, not WHETHER it was used well. |

### ROAST's Competitive Advantage

**None of these tools are fun.** That's the moat.

- Nobody tweets their Lighthouse score. People WILL tweet "My website got a 2.8 and the AI said my hero section looks like a hospital waiting room."
- Existing tools give data. ROAST gives **opinions** — specific, funny, shareable opinions.
- The roast format is inherently viral. Feedback tools are used privately. Roasts are shared publicly.
- Low barrier: no sign-up, no setup, no waiting. Paste URL → get roasted in seconds.

### Positioning
ROAST is NOT competing with Lighthouse or Hotjar. It's competing with **asking your designer friend for honest feedback** — except the friend is always available, never sugarcoats, and is funnier than your actual friends.

## 7. Product Vision & Roadmap

### Evolution: Entertainment → Tool → Platform

| Version | Focus | Scope | Key Features |
|---------|-------|-------|-------------|
| **v1 (MVP — NOW)** | Entertainment / Viral | Single page roast | Paste URL → screenshot → AI roast with scores → share |
| **v2** | Deeper Analysis | Full site crawl | Multi-page roast, page-by-page breakdown, roast history, shareable links |
| **v3** | Actionable Tool | Recommendations | Specific fixes with code snippets, before/after comparisons, competitor analysis, PDF reports |
| **v4** | Platform / Monitoring | Continuous | Weekly roast digests ("your site got worse"), team dashboards, CI/CD integration, API access |

### v2: Full Application Review (Post-Launch)
- **Site Crawler**: Automatically discover and roast key pages (home, pricing, about, blog, docs)
- **Page-by-Page Scores**: Individual roast for each page + aggregate site score
- **Roast History**: Track scores over time — see if your site is improving or getting worse
- **Comparison Mode**: Roast two sites side-by-side (your site vs competitor)
- **Mobile vs Desktop**: Compare roasts across viewports

### v3: From Roast to Recommendations
- **"Fix This" Mode**: Toggle from roast to actionable recommendations with priority ranking
- **Code Suggestions**: AI-generated CSS/HTML fixes for specific issues found
- **Before/After**: Re-roast after changes to see score improvements
- **Export**: PDF report for stakeholders, Notion/Linear integration for tasks
- **Competitor Benchmarking**: "Your site scored 4.2. The average in your industry is 6.8."

### v4: Monitoring & Platform
- **Weekly Roast Digest**: Automated email — "Here's what changed on your site this week"
- **Regression Alerts**: "Your trust score dropped from 7 to 4 after the last deploy"
- **CI/CD Integration**: Run ROAST as part of your deploy pipeline, fail builds below threshold
- **Team Features**: Multiple team members, comment threads, assign fixes
- **API Access**: Let agencies and tools integrate roasting into their workflows
- **Widget/Badge**: "Roasted by ROAST — Score: 7.8" badge for sites that pass

## 8. Technical Architecture

### Frontend
- **Next.js 15** with App Router for SSR/streaming
- **Tailwind CSS v4** for styling
- **Framer Motion** for animations (score reveals, transitions)
- **shadcn/ui** for base components

### Backend
- **Next.js API Routes** for serverless functions
- **Groq API** (Llama 4 Scout with vision) — free tier for MVP, upgradeable to Claude/GPT later
- **Screenshot service**: Microlink API (primary) + thum.io (fallback), upgradeable to Puppeteer
- **Streaming**: ReadableStream for real-time roast delivery

### Data (Post-MVP)
- **Database**: Supabase or Planetscale for storing roasts
- **Storage**: Vercel Blob or S3 for screenshots
- **Cache**: Vercel KV for rate limiting

### Infrastructure
- **Hosting**: Vercel
- **Domain**: roast.dev or getroasted.dev
- **Analytics**: Vercel Analytics + PostHog

## 7. AI Prompt Design

### Roast Persona
The AI should behave like a brutally honest design critic with the wit of a stand-up comedian. Think Simon Cowell meets a senior UX designer who's had too much coffee.

### Key Principles
- **Specific, not generic**: Reference actual elements on the page ("Your hero image looks like a stock photo from 2012")
- **Funny but useful**: Every joke should contain a real insight
- **Balanced savagery**: Roast hard but end with one genuine, specific compliment
- **No personal attacks**: Roast the product, never the person
- **Use analogies**: "Your pricing page has more confusion than a Christopher Nolan movie"

### Scoring Guidelines
- 0-2: Catastrophically bad, needs complete rebuild
- 3-4: Significant issues, major work needed
- 5-6: Mediocre, lots of room for improvement
- 7-8: Good with notable issues
- 9-10: Exceptional (rarely given — the AI should be stingy with high scores)

## 8. Design Direction

### Visual Identity
- **Bold and confrontational** — not a friendly SaaS landing page
- Dark theme with accent colors (fire/orange tones)
- Large, impactful typography
- Minimal UI — the roast content is the star

### Tone & Voice
- Headlines: "Let's see how bad it really is." / "Your site. Our honest opinion."
- Loading states: "Sharpening our insults..." / "Finding everything wrong..." / "This might hurt..."
- Error states: "Even we couldn't roast this — your site is unreachable"

### Key UI Elements
- Oversized URL input with flame/fire theming
- Score displays with animated fill gauges
- Typewriter effect for roast text streaming
- Confetti (or fire) animation on extremely low/high scores

## 9. Success Metrics

### Launch Week
- 1,000+ unique roasts generated
- 100+ social shares
- < 3s time-to-first-roast-word (streaming)

### Month 1
- 10,000+ roasts generated
- 500+ daily active users
- Feature on Product Hunt, Hacker News, or similar

### Virality Indicators
- Share rate > 20% (users who share their roast)
- Return rate > 30% (users who roast multiple sites)
- Organic mentions on Twitter/X, LinkedIn

## 10. Risks & Mitigations

| Risk | Mitigation |
|------|-----------|
| AI generates offensive content | Strict prompt engineering; roast the product, not people |
| Screenshot capture fails | Graceful fallback; roast based on URL/domain alone |
| High API costs at scale | Start with Groq free tier; cache results; rate limit; upgrade to paid APIs with revenue |
| Legal concerns from roasted sites | Add disclaimer; keep roasts about public-facing content |
| Abuse (roasting competitors maliciously) | Rate limiting; no anonymous permanent links initially |

## 11. Monetization (Future)

- **Free tier**: 3 roasts/day
- **Pro tier ($9/mo)**: Unlimited roasts, detailed recommendations, PDF reports, priority queue
- **Team tier ($29/mo)**: Collaborative roasts, comparison mode, historical tracking
- **API access**: For agencies and tools to integrate roasting capabilities

## 12. Timeline

### Week 1: Foundation
- [x] Project setup (Next.js, Tailwind, shadcn)
- [x] Landing page design & build (dark fire theme, hero, example roasts)
- [x] URL input + validation
- [x] Screenshot capture integration (Microlink + thum.io fallback)
- [x] AI integration with streaming (Groq + Llama 4 Scout vision)
- [x] Results page with animated score gauges
- [x] Loading states with witty messages
- [x] Error handling with fallback (text-only roast when screenshot fails)

### Week 2: Polish & Launch
- [ ] Mobile responsiveness polish
- [ ] Rate limiting (IP-based)
- [ ] SEO & OG meta tags for sharing
- [ ] Deploy to Vercel
- [ ] Product Hunt launch prep
- [ ] Landing page copy refinement

### Week 3+: Growth (v2)
- [ ] Shareable roast links (/r/[id])
- [ ] Social image generation (roast cards)
- [ ] Roast history / Wall of Shame
- [ ] Full site crawl (multi-page roast)
- [ ] Analytics & optimization
