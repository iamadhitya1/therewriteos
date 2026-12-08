# RewriteOS

**Personal OS for builders — goals, tasks, habits, and reflections in one focused space.**

[![Live App](https://img.shields.io/badge/Live%20App-rewriteos--rwl.vercel.app-7c6dfa?style=for-the-badge)](https://rewriteos-rwl.vercel.app)
[![Part of Rewrite Labs](https://img.shields.io/badge/Part%20of-Rewrite%20Labs-0a0a0a?style=for-the-badge)](https://rewritelabs.vercel.app)

🌐 **[rewriteos-rwl.vercel.app](https://rewriteos-rwl.vercel.app)**

---

## What Is RewriteOS?

RewriteOS is a personal productivity OS built for engineers and founders who want one focused place to manage goals, tasks, daily habits, and reflections — without the noise of bloated project management tools.

One tab. Everything you need to ship.

---

## Features

- **Goals** — set and track long-term goals with progress visibility
- **Tasks** — daily task management with priority and completion tracking
- **Habits** — build streaks around the things that matter
- **Reflections** — end-of-day journaling and review prompts
- **Dashboard** — unified view of what's due, what's done, and what's next

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React + Vite |
| Styling | Tailwind CSS |
| Auth | Clerk |
| Deployment | Vercel |

---

## Part of Rewrite Labs

RewriteOS is one of seven AI tools built under [Rewrite Labs](https://rewritelabs.vercel.app).

| Tool | What It Solves |
|---|---|
| [Sage](https://joinsage.vercel.app) | AI nutrition coach |
| [Nura](https://meetnura.vercel.app) | AI companion for mental wellness |
| [Lectura.AI](https://lectura-rwl.vercel.app) | AI lecture transcription + study tools |
| [DataPulse](https://datapulse-rwl.vercel.app) | Upload data, get instant insights |
| [FocusVision](https://focusvision-rwl.vercel.app) | Real-time distraction detection |
| [Unclause](https://unclause-rwl.vercel.app) | Understand contracts before you sign |

---

## Built by

**[M. Adhitya](https://iamadhitya.vercel.app)** — builder at [Rewrite Labs](https://rewritelabs.vercel.app) personal studio, final-year B.Tech Computer Engineering student. Builds AI products and open source libraries.

🌐 [iamadhitya.vercel.app](https://iamadhitya.vercel.app) · [LinkedIn](https://www.linkedin.com/in/iamadhitya/) · [GitHub](https://github.com/iamadhitya1)

---

© 2026 M. Adhitya · Rewrite Labs. All rights reserved.

---

## Set up on a new laptop

Install [Git](https://git-scm.com) and [Node.js 22](https://nodejs.org). Then:

```powershell
git clone https://github.com/iamadhitya1/therewriteos.git therewriteos/rewrite-os
```

```powershell
cd therewriteos/rewrite-os
```

```powershell
npm ci
```

### Keys

Create `.env.local` in the project folder. Never commit it. Add the same values in the Vercel
project under Settings, Environment Variables.

| Name | Where to get it |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk dashboard, API keys |

### Run, test and deploy

```powershell
npm run dev
```

```powershell
npm test
```

Deploy. Link the project once. The build script then writes a separate deploy folder:

```powershell
npx vercel link --project rewriteos
```

```powershell
npm run build:vercel
```

```powershell
cd ../../rewriteos-deploy
```

```powershell
npx vercel --prod
```

## Licence

All rights reserved. See [LICENSE](LICENSE).
