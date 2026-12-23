# BGTI KRONO HACK 2K27 — Full-Fledged College Hackathon Portal

**Internal College-Level Hackathon** · Brilliant Group of Technical Institutions (BGTI), Abdullapurmet, Hyderabad  
**Event:** Saturday, January 23, 2027 · 9:00 AM IST · Main Auditorium, Bril Campus  
**Registration fee:** ₹600/- per team (2–4 members) · **Deadline:** Jan 5, 2027

A production-ready full-stack web application preserving the original dark-navy / glassmorphism design system while adding a real database, secure server-side admin & judge authentication, payment screenshot storage, automatic email notifications, real-time multi-device sync, project submissions, jury scoring and a live leaderboard.

---

## Features

| Area | What's implemented |
| --- | --- |
| **Public portal** | Live IST countdown to Jan 23, 2027 9:00 AM IST, 6 official themes, searchable `KH27-*` problem bank, 12-hour schedule, prizes, rules & FAQ |
| **3-step registration** | Team details → dynamic UPI QR / GPay / PhonePe / Paytm / Any UPI App (`8332091729@superyes`, `AKARAPU SWAPANTH KUM`, ₹600) → 12-character UTR + payment screenshot verification |
| **UTR security** | Client + server regex validation, live availability check, `UNIQUE` database constraint, clear duplicate submission errors |
| **Screenshot storage** | Uploaded via Multer to disk (`/api/admin/screenshots/:filename`); **admin-authenticated only** |
| **Email notifications** | Automatic organizer notification (`akarapuswapanth98@gmail.com`) with all team details, UTR and screenshot **attached** + automatic leader confirmation with Pass ID |
| **Secure auth** | No PIN in the browser. Admin passwords are bcrypt-hashed in SQLite; sessions are signed JWTs in httpOnly cookies (`ADMIN_PASSWORD`, `JWT_SECRET`, `JUDGE_CODE`) |
| **Organizer console** | Verified / Rejected / Pending status, one-click **QR Check-In Scanner** (camera + manual `K27-XXXX`), CSV exports, announcements, mentor ticket claim/resolve, test record clearing |
| **Real-time sync** | Socket.IO broadcasts registrations, announcements, mentor queue and leaderboard to every phone & laptop; automatic polling fallback |
| **Projects & Jury** | Pass-ID-based project submission (GitHub, demo, tech stack, pitch), protected jury scoring (Innovation 30 + Execution 30 + UI/UX 20 + Impact 20), auto-ranked live leaderboard |
| **Digital Entry Pass** | Scannable QR encoding the team's `K27-XXXX` ID, checked-in badge, Copy ID and Print/PDF |
| **Built-in checks** | 11 live self-tests in the *Test Portal Functions* drawer, plus `npm test` API test suite |

---

## Tech Stack

- **Backend:** Node.js (≥ 22.5) + Express 5
- **Database:** Embedded SQLite via built-in `node:sqlite` (real relational DB, zero native modules, zero cost)
- **Realtime:** Socket.IO
- **Uploads:** Multer → local disk (protected by admin auth)
- **Auth:** bcryptjs + jsonwebtoken + httpOnly session cookie
- **Email:** Resend HTTP API → SMTP (Nodemailer) → server outbox fallback
- **Frontend:** Original `index.html` design system + Tailwind CDN + QRious + html5-qrcode + `/app.js`, enhanced by `/immersive.js` with locally vendored libraries in `public/vendor/`:
  - **GSAP 3.12.5 + ScrollTrigger 3.12.5** — hero entrance timeline, desktop pinned horizontal themes gallery (scrub + snap), schedule timeline scrub, card scroll reveals, prize-card tilt
  - **Lenis 1.1.13** — smooth scrolling synced to the GSAP ticker and section navigation
  - **Three.js 0.160.0 + GLTFLoader + RoomEnvironment** — bundled in `/vendor` for optional future `.glb` models (`public/models/manifest.json`); hero 3D model disabled by request
  - **anime.js 4.2.0 `splitText`** — word/character reveal on section headings

All motion respects `prefers-reduced-motion` and degrades gracefully without affecting registration, payments or API features.

> **Why this stack?** It is the zero-cost Node.js/Express + SQLite option from the build prompt. Everything required (database, storage, realtime, auth, email delivery) works with a single `npm install && npm start` and no external accounts. Optional Supabase variables remain in `.env.example` for teams that later migrate.

---

## Local Setup

### 1. Prerequisites
- **Node.js 22.5 or newer** (Node 26 recommended; `node:sqlite` is built in)
- npm (bundled with Node)

### 2. Install & configure
```powershell
npm install
Copy-Item .env.example .env
```

Edit `.env` and set at minimum:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=choose-a-strong-organizer-password
JWT_SECRET=<64-char random hex>
JUDGE_CODE=<shared jury access code>
ORGANIZER_EMAIL=akarapuswapanth98@gmail.com
```

Generate a strong `JWT_SECRET`:
```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> If `ADMIN_PASSWORD` is omitted in development, the server generates a random password once and prints it in the console. In production, always set it explicitly.

### 3. Start
```powershell
npm start
# or for development with auto-reload:
npm run dev
```

Open **http://localhost:3000**.

### 4. Run automated checks
```powershell
npm test
```
Also click **Test Portal Functions** (top-right) in the portal to run 11 live browser + API checks (countdown, theme filtering, dynamic member fields, form validation, UPI QR, UTR validation, duplicate-UTR DB rejection, screenshot upload handling, API/DB health, realtime sync, Pass ID format).

---

## Email Delivery

The organizer inbox is always `ORGANIZER_EMAIL` (default `akarapuswapanth98@gmail.com`) — teams cannot redirect notifications.

| Mode | How to enable | Notes |
| --- | --- | --- |
| **Resend** (recommended) | Set `RESEND_API_KEY` and `EMAIL_FROM` | Verify your sending domain in Resend (`https://resend.com/domains`) and use an address on that domain in `EMAIL_FROM`. `onboarding@resend.dev` can only send to the Resend account owner's own inbox. |
| **SMTP** (easiest with Gmail) | Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER=akarapuswapanth98@gmail.com`, `SMTP_PASS=<Gmail App Password>` | In Gmail: enable **2-Step Verification**, then **Google Account → Security → App passwords → Mail → Other** to generate a 16-character password. Use that (not your normal Gmail password). Gmail allows ~500 sends/day. Brevo / Mailtrap SMTP also work. |
| **Outbox** (default) | Leave both unset | Emails are rendered and stored in the `email_outbox` table and logged to the server console for inspection without sending. |

**Verify delivery in 1 click:** sign in as organizer → **Organizer Console → Email Delivery → Send Test Email**. The badge shows `Resend Live`, `SMTP Live` or `Outbox (Not Sending)`, and the list shows the status (`sent` / `failed` / `logged`) of recent messages with any provider error.

Every email (sent, failed or logged) is recorded in `email_outbox` with recipient, subject, HTML/text and provider status. Registration proceeds even if a provider is temporarily unavailable.

> `GROQ_API_KEY` (if set) is read **only by the server** from `.env` and is never sent to the browser. It is not used for email delivery.

---

## Organizer & Judge Guide

### Organizer sign-in
Click the shield button (**Organizer Login**) in the header (or **Organizer View** / **Organizer Sign In** on the Live Desk) and enter `ADMIN_USERNAME` + `ADMIN_PASSWORD`. Sessions remain valid for 12 hours via an httpOnly cookie.

Organizer capabilities:
- **Directory → Organizer View:** full team data, leader contact info, UTR IDs, protected payment screenshots, **Verify / Reject / Pending** payment buttons, stats and CSV export. Clicking **Reject** asks for confirmation and then **permanently deletes** the team's registration, uploaded screenshot, UTR, project submission, judge scores and related notification logs. Unlocking a Digital Entry Pass and venue check-in require `Verified` status.
- **QR Check-In:** Organizer Console → **Start Camera Scanner**, or enter `K27-XXXX` manually. The Digital Entry Pass QR encodes the Pass ID directly (legacy `BGTI-K27|ID:K27-XXXX` strings also work).
- **Live Announcements:** post/delete updates; the newest appears in the top banner on every device in real time.
- **Mentor Help Queue:** claim/resolve tickets synced across devices.
- **Test Records:** registrations with a UTR beginning with `TEST` are flagged as test data and can be cleared together with their uploads and submissions.
- **Exports:** `/api/admin/export/registrations.csv` and `/api/admin/export/submissions.csv`.

### Judge sign-in
In **Project Submission & Jury Dashboard**, click **Judge Sign In** and enter `JUDGE_CODE` (or the organizer password). Score every submitted project out of 100. Multiple judges can score the same submission; the leaderboard ranks by **average total score** in real time.

---

## Database Schema

Tables created automatically on first boot in `data/kronic.db` (WAL mode, foreign keys enabled):

| Table | Key columns |
| --- | --- |
| `registrations` | `id` (`K27-XXXX` PK), `team_name`, `college_name`, `theme`, `problem_id`, `problem_title`, `team_size` (2–4), `leader_name`, `leader_email`, `leader_phone`, `members` (JSON), `fee_amount` (600), `utr_id` (**UNIQUE**, 12 chars), `screenshot_url`, `payment_status`, `checked_in`, `is_test`, `created_at` |
| `announcements` | `id`, `message`, `posted_by`, `created_at` |
| `mentor_tickets` | `id`, `team_name`, `table_number`, `category`, `issue`, `status`, `claimed_by`, `created_at` |
| `submissions` | `id`, `registration_id` (FK, UNIQUE), `github_url`, `demo_url`, `tech_stack`, `pitch_summary`, `submitted_at`, `updated_at` |
| `judging_scores` | `id`, `submission_id` (FK), `judge_name`, `innovation`, `execution`, `ui_ux`, `impact`, `total_score`, `created_at`, `UNIQUE(submission_id, judge_name)` |
| `admins` | `id`, `username`, `password_hash` (bcrypt), `role`, `created_at` |
| `email_outbox` | `id`, `to_email`, `subject`, `html`, `text`, `status`, `provider`, `error`, `created_at` |

**Backup:** copy `data/kronic.db` (plus `data/kronic.db-wal` / `-shm` while running, or stop the server first) and the uploads directory (`storage/uploads` locally, `data/uploads` on Render).

---

## Deployment

### Render (recommended for this stack)
1. Push this folder to a GitHub repo.
2. Create a **Web Service** from `render.yaml` (or manually: Runtime **Node**, Build `npm install`, Start `npm start`, Health Check `/api/health`).
3. Add a **persistent disk** mounted at `/app/data` and set `DATABASE_URL=file:./data/kronic.db` and `UPLOAD_DIR=./data/uploads` (both are preconfigured in `render.yaml`).
4. Set secrets in the Render dashboard: `ADMIN_PASSWORD`, `JWT_SECRET`, `JUDGE_CODE`, `RESEND_API_KEY`, `EMAIL_FROM`, `APP_BASE_URL=https://your-service.onrender.com`.
5. Use a **paid instance with a persistent disk** for real event data — Render's free plan has an ephemeral filesystem, so DB/uploads would reset on redeploy.

### Vercel (frontend) + Render (backend) — recommended for Vercel hosting
Vercel Functions have a read-only/ephemeral filesystem and cannot host the SQLite DB, uploaded screenshots or Socket.IO WebSockets. This repo is preconfigured to serve the static portal from **Vercel** while proxying `/api/*` and `/socket.io/*` to the **Render** backend:

1. **Deploy the backend on Render first** using `render.yaml` (steps above). Note its URL, e.g. `https://bgti-kronic-2k27-portal.onrender.com`. Set `APP_BASE_URL` on Render to your **final Vercel URL** so email links point to the public portal.
2. **Set the Render URL in `vercel.json`**: replace `https://YOUR-RENDER-SERVICE.onrender.com` in both rewrite destinations with your Render service URL, then commit.
3. **Deploy to Vercel** (from this folder):
   ```powershell
   npx vercel --prod
   ```
   `vercel.json` serves `public/` as the static frontend and HTTP-rewrites `/api/(.*)` and `/socket.io/(.*)` to Render. Because the proxy is same-origin from the browser, the httpOnly admin session cookie works normally.
4. **Realtime on Vercel:** `public/app.js` detects `*.vercel.app` and switches Socket.IO to **long-polling** (WebSockets cannot cross Vercel rewrites), so registrations, announcements, mentor queue and leaderboard still sync across devices. Direct visits to the Render URL use full WebSockets.
5. `.vercelignore` excludes `.env`, `data/`, `storage/` and `node_modules/` from the Vercel upload.

> Deploying this unmodified app directly as a standalone Vercel serverless function is **not supported** — the SQLite DB and payment screenshots would be lost on cold starts/redeploys. For pure Vercel serverless, migrate to PostgreSQL/Supabase + S3/Supabase Storage + SSE/polling.

### Supabase migration option
Swap `server/db.js` for `@supabase/supabase-js` with the same SQL schema in Supabase SQL Editor, store screenshots in Supabase Storage, and use Supabase Realtime for the four sync channels. The frontend API contract (`/api/*` + Socket.IO event names) can be kept intact with an adapter.

---

## Security Notes

- No admin PIN or password exists in `public/` — all privileged routes enforce JWT roles on the server (`requireAdmin` / `requireJudge`).
- Public endpoints never expose UTR IDs, leader phone/email, member names or screenshot URLs.
- Screenshots are served only to authenticated organizers with `Cache-Control: private, no-store`.
- Login attempts are rate-limited; passwords are bcrypt-hashed; cookies are `HttpOnly`, `SameSite=Lax`, and `Secure` in production.
- Set `NODE_ENV=production` and `APP_BASE_URL` before going live.

---

## Coordinator Contacts

- **Phone:** [+91 83320 91729](tel:+918332091729)
- **Email:** [akarapuswapanth98@gmail.com](mailto:akarapuswapanth98@gmail.com)

© 2027 BGTI KRONIC 2K27. All rights reserved.
