# GOD MODE v8 — YouTube Analytics Dashboard

AI-powered YouTube channel analytics and content generation platform.  
Stack: **Next.js 14 · TypeScript · Tailwind CSS · n8n · Vercel**

---

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/godmode-v8.git
cd godmode-v8
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Environment Variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_APP_ENV=development
NEXT_PUBLIC_N8N_WEBHOOK_BASE=https://rinkun1.app.n8n.cloud/webhook
NEXT_PUBLIC_N8N_MAIN_ENDPOINT=godmode-v8
NEXT_PUBLIC_N8N_LOG_ENDPOINT=godmode-v8-log
NEXT_PUBLIC_N8N_ERROR_ENDPOINT=godmode-v8-error
```

No server-side secrets required — all webhook calls are client-side to your n8n instance.

---

## Webhook Endpoints

| Purpose | URL |
|---------|-----|
| Main    | `https://rinkun1.app.n8n.cloud/webhook/godmode-v8` |
| Logging | `https://rinkun1.app.n8n.cloud/webhook/godmode-v8-log` |
| Errors  | `https://rinkun1.app.n8n.cloud/webhook/godmode-v8-error` |

---

## Build & Deploy

```bash
# Type check
npm run type-check

# Production build
npm run build

# Start production server
npm start
```

---

## Deploy to Vercel

1. Push to GitHub
2. Import repo at [vercel.com/new](https://vercel.com/new)
3. Add environment variables in Vercel dashboard
4. Deploy — zero config needed

---

## Pages

| Route | Description |
|-------|-------------|
| `/dashboard` | Main analytics overview |
| `/dashboard/videos` | Full sortable video table |
| `/dashboard/ideas` | AI-generated content ideas |
| `/dashboard/revenue` | Revenue tracking + charts |
| `/dashboard/generate` | AI content generation panel |
| `/dashboard/settings` | Channel + webhook config |
