<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Express](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://postgresql.org)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)](https://socket.io)
[![Clerk](https://img.shields.io/badge/Clerk_Auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white)](https://clerk.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

![GitHub repo size](https://img.shields.io/github/repo-size/aryan45sandilya/EQUILIBRIUM-FINANCE-?style=flat-square&color=E0FF00&labelColor=000000)
![GitHub last commit](https://img.shields.io/github/last-commit/aryan45sandilya/EQUILIBRIUM-FINANCE-?style=flat-square&color=FF00F5&labelColor=000000)
![GitHub stars](https://img.shields.io/github/stars/aryan45sandilya/EQUILIBRIUM-FINANCE-?style=flat-square&color=00D1FF&labelColor=000000)

> **A production-grade Splitwise alternative** — split expenses, simplify debts with a greedy algorithm, settle up in real-time, and get notified instantly.

[🚀 Live Demo](#) · [🐛 Report Bug](https://github.com/aryan45sandilya/EQUILIBRIUM-FINANCE-/issues) · [✨ Request Feature](https://github.com/aryan45sandilya/EQUILIBRIUM-FINANCE-/issues)

</div>

---

## ✨ Features

| | Feature | Details |
|---|---|---|
| 🏠 | **Group Management** | Create groups, invite by email, manage roles |
| 💸 | **Flexible Splits** | Equal · Percentage · Exact · Shares |
| 🧠 | **Debt Simplification** | Greedy matching of net debtor and creditor balances |
| 🔔 | **Real-time Notifications** | Socket.IO — instant alerts |
| ✅ | **One-click Settlement** | Mark paid, balances update instantly |
| 📊 | **Spend Analytics** | Category and member breakdown |
| 🔐 | **Clerk Auth** | Passwordless, OAuth, secure JWT |

---

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS, TanStack Query, Zustand |
| **Backend** | Express.js, TypeScript, Zod |
| **Database** | PostgreSQL via Supabase |
| **Auth** | Clerk (JWT + OAuth) |
| **Realtime** | Socket.IO |
| **CI/CD** | GitHub Actions |

---

## 🚀 Local Setup

Clone once:

```bash
git clone https://github.com/aryan45sandilya/EQUILIBRIUM-FINANCE-.git
```

In the first terminal, from the clone root, set up the backend. Reuse your `.env` if it exists, and fill in the local service settings before starting the server.

```bash
cd src/backend
[ -f .env ] || cp .env.example .env
npm install
npm run dev
```

In a second terminal opened at the clone root, start the separate frontend. Set its local service URLs and authentication settings before startup.

```bash
cd src/frontend
[ -f .env.local ] || cp .env.example .env.local
npm install
npm run dev
```


## 🧠 Debt Simplification Algorithm
<div align="center">
 External image blocked for security
https://capsule-render.vercel.app/api?type=waving&color=0:E0FF00,100:FF00F5&height=120&section=footer&text=Built+by+Aryan+Sandilya&fontColor=000000&fontSize=20&fontAlignY=70
Show this image

</div>

## Repository checks and generated files

GitHub Actions runs the settlement regression tests and TypeScript build from
`src/backend`, plus the root Vite application's production build. The workflow
uses the repository's actual folders and package scripts. It performs checks
without deployment credentials; production deployment remains configured with
your hosting provider.

The separate `src/frontend` Next.js project remains available in source. Its
generated `.next` cache is excluded from Git and recreated by its build command.

## File organization

The full-stack setup guide is in `docs/full-stack-guide.md`, editor settings are in `.vscode/`, and the database seed is beside its schema in `src/backend/prisma/`. Existing frontend and API deployment roots are preserved.

## Walkthrough and local checks

The settlement docs separate suggested transfers from recorded group payments. See the [code walkthrough](docs/settlement-flow.md) and [local verification guide](docs/settlement-flow-checks.md).
