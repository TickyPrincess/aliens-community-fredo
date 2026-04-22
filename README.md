# Aliens Community — Fredo (Demo MVP)

Frontend-heavy demo shell for a research platform about UFO/UAP anomaly cases.

## Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Lightweight shadcn-style UI components
- Local mock data (no real backend, no real AI pipeline)

## Included pages
- Landing: `/`
- Explore dashboard: `/explore`
- Fredo AI search: `/fredo`
- Cases directory: `/cases`
- Case detail: `/cases/[id]`
- Timeline: `/timeline`
- Archive: `/archive`
- Community: `/community`
- Briefings: `/briefing`
- Briefing detail: `/briefing/[id]`
- Optional map: `/map`

## Local run
```bash
npm install
npm run dev
```
Open: `http://localhost:3000`

## Demo behavior
- Simulated Fredo responses with typing/loading states
- Search/filter/sort on case directory
- Typed mock models for cases, witnesses, evidence, documents, theories, briefings, and community posts
- Credibility/confidence markers and uncertainty notes

## Deploy (Vercel)
### 1) Push to GitHub
```bash
git init
git add .
git commit -m "Initial MVP: Aliens Community + Fredo demo shell"
git branch -M main
git remote add origin https://github.com/<your-username>/aliens-community-fredo.git
git push -u origin main
```

### 2) Deploy
- Import repo in Vercel UI, or run:
```bash
npm i -g vercel
vercel
vercel --prod
```

No env vars required for demo mode.
