# Personal Website

A Turborepo containing two Next.js applications and a small FastAPI service.

## Local development

Prerequisites:

- Node.js 24 LTS and npm
- Python 3.11 or newer

Install both the JavaScript and Python dependencies:

```bash
npm run setup
cp apps/frontend/main/.env.example apps/frontend/main/.env.local
cp apps/frontend/blog/.env.example apps/frontend/blog/.env.local
```

Start the full local stack:

```bash
npm run dev
```

The services run at:

- Main site: http://localhost:3001
- Blog: http://localhost:3002
- FastAPI: http://localhost:8000

The committed `.env.example` files document the required local URLs. Keep
machine-specific `.env.local` files untracked.

## Useful commands

```bash
npm run lint
npm run build
npm start
```

## Stack

- Next.js App Router and React
- CSS
- Turborepo
- FastAPI and Uvicorn
- Vercel
