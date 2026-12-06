# KartScope — Mario Kart 8 Deluxe Time Trial Analyzer

**Software Engineering with AI — Final Project**
**Team:** Drew Strickland and Anna Kim

## Project Overview

KartScope is a web application that analyzes gameplay recordings from **Mario Kart 8 Deluxe** and gives players an interpretable performance score, race statistics, and suggestions for improvement. Users can create an account, upload a supported recording, review the analysis, save their results, and monitor improvement over time.

The current video-analysis prototype is calibrated for **SNES Rainbow Road, 150cc Time Trials**. The project deliberately focuses on a limited scope so its measurements can be tested against actual gameplay rather than claiming to support every course and game mode.

## Temporary Online Demo (December 2026)

**Demo URL:** https://overtone-easel-rural.ngrok-free.dev

KartScope is temporarily accessible through **ngrok's free tunneling service** for final-project evaluation. This is **not a standalone cloud deployment**: the Next.js application, Python analyzer, and C# scoring components run on the team's local Windows computer; ngrok forwards public HTTPS requests to that computer. Supabase hosts the PostgreSQL database separately.

**Availability and limitations:**

- The site is available only while the host computer is powered on, awake, connected to the internet, and running both KartScope and ngrok. Access may be interrupted by restarts, connectivity issues, or the temporary service ending. The link is intended for short-term course evaluation, not permanent production hosting.
- Video uploads through ngrok may be substantially slower than uploads through localhost because the video must be transferred over the internet **before** local analysis can finish.
- The ngrok free plan has data-transfer limits, including a **1 GB/month outgoing-data allowance** at the time of this evaluation. This is **not** a 1 GB monthly video-upload allowance. Traffic limits or other free-plan restrictions may affect remote use.
- Large recordings can take several minutes to upload and process. The preloaded demonstration races are an alternative when testing the user interface.
- Account creation and login use the application's authentication system. Password-reset emails may be restricted by the Resend test sender configuration.

If the demo is unreachable, the repository and the local setup instructions below provide the project source and a way to run it on a suitably configured machine.

## Features

- User registration, login, logout, and account-protected application pages
- Email-based password recovery flow (subject to email-provider restrictions)
- Video upload and automatic analysis of supported Time Trial recordings
- Race start and finish detection from on-screen **GO!** and **FINISH!** indicators
- Lap-time estimates, lap-performance scoring, and coin-management measurements
- Coin-count timeline, time spent at ten coins, average coins, and candidate coin-loss events
- Overall performance score and data-driven improvement recommendations
- Example good and bad races, plus a scoring-methodology page
- Saved race history and individual race-analysis views
- Skill Progression dashboard with score and finish-time charts
- User-specific database records and protected access to race results

## Scoring Approach and Scope

The final prototype evaluates **lap performance and coin management** using video-derived measurements and the C# scoring component. Lap and coin values derived from OCR are estimates and may be uncertain when the HUD is obscured or the recording quality is poor. Candidate coin-loss events should not be treated as confirmed item hits.

Earlier design iterations considered broader metrics: racing-line and shortcut efficiency, drift quality and mini-turbos, mushroom timing, kart-build suitability, and online multiplayer items/finishing position. Those ideas were **not all implemented or validated** in the final video-based prototype and should not be mistaken for supported scoring features.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend and server routes | Next.js 16, React, TypeScript |
| UI and charts | Tailwind CSS, Recharts |
| Video analysis | Python, OpenCV, NumPy, Tesseract OCR |
| Performance scoring | C# / .NET |
| Database | PostgreSQL hosted on Supabase |
| Authentication | Application-managed JWT sessions and bcrypt |
| Email recovery | Resend |
| Temporary external access | ngrok (free tunnel) |
| Source control | Git and GitHub |

## Local Installation and Setup

### Prerequisites

- Node.js and npm
- Python 3.12 and the dependencies in `video-analysis/requirements.txt`
- A compatible .NET SDK for the backend scoring component
- Tesseract OCR installed and available to the analyzer
- Authorized credentials for the project's Supabase PostgreSQL database

### 1. Clone the repository

```powershell
git clone https://github.com/DrewS0320/SEwAI-Final-Project.git
cd SEwAI-Final-Project
```

### 2. Set up the database

KartScope uses PostgreSQL hosted on Supabase. The database schema is in `database/schema.sql`. Obtain the **Supabase Session Pooler** connection details securely from the project administrator. The application uses `frontend/supabase-ca.crt` to verify the database's TLS certificate.

The repository also includes `docker-compose.yml` for the earlier local-database development workflow; the final shared application uses Supabase. Local database files and IDs must not be mixed with the live account data without an appropriate migration.

### 3. Install Python dependencies

```powershell
cd video-analysis
python -m pip install -r requirements.txt
cd ..
```

Confirm Python and Tesseract OCR are correctly installed. The analyzer can be directed to a specific Python executable with the `KART_PYTHON` environment variable.

### 4. Install frontend dependencies

```powershell
cd frontend
npm.cmd install
```

`npm.cmd` is shown for Windows PowerShell, where the `npm.ps1` execution policy can otherwise block `npm`. On systems where `npm` works normally, `npm install` is equivalent.

### 5. Configure private environment variables

Create `frontend/.env.local` using **placeholder values**, replacing them locally with the project's actual credentials:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@POOLER_HOST:5432/postgres
AUTH_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
RESEND_API_KEY=REPLACE_WITH_YOUR_RESEND_KEY
EMAIL_FROM=onboarding@resend.dev
APP_URL=http://localhost:3000
```

A secret can be generated with:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Use `APP_URL=http://localhost:3000` for local development. When serving through the current public ngrok domain, the team's tested configuration sets `APP_URL=https://overtone-easel-rural.ngrok-free.dev`, followed by rebuilding/restarting the application. Adjust it if the public domain changes.

**Never commit `.env.local`, passwords, connection strings containing real credentials, or API tokens.** The frontend's `.gitignore` excludes `.env*` files.

### 6. Run locally (development)

From `frontend`:

```powershell
# Optional, if the application does not find the correct Python installation:
$env:KART_PYTHON = "C:\Path\To\Python\python.exe"
npm.cmd run dev
```

Open http://localhost:3000 (or the port displayed by Next.js).

### 7. Run locally (production build)

The production build was used for the temporary public demonstration because login through the development server did not behave reliably behind the tunnel.

```powershell
# From frontend; ensure any previous Next.js server is stopped first
npm.cmd run build
npm.cmd run start
```

Open http://localhost:3000. The server must remain running during use.

### 8. Optional: make the local production server temporarily available through ngrok

Install and configure a recent ngrok agent using your **own** ngrok account and its private authentication token. Start KartScope first on port 3000; in a **separate PowerShell window**, start the tunnel:

```powershell
ngrok http --domain=overtone-easel-rural.ngrok-free.dev 3000
```

The displayed domain must be assigned to your ngrok account. Do not use this exact `--domain` value unless you control it; for another account, follow the ngrok dashboard instructions for its assigned domain. Keep **both** the KartScope and ngrok processes running. Stop the tunnel with `Ctrl+C` when external access is no longer needed.

This command publishes the local web server to the internet. Protect accounts and credentials, and avoid using a public tunnel for confidential recordings or sensitive data.

## Testing and Validation

During development, the team exercised:

- Registration, login, logout, and protected routes
- Supabase connection and user-specific race-data access
- Separate user accounts to check that race history is not exposed across users
- Video uploads and end-to-end analysis of supported recordings
- Lap-time recognition and coin-count/timeline behavior using multiple races
- Handling of invalid or unsupported videos and missing coin measurements
- Saved race history and Skill Progression charts
- Successful Next.js production build and remote sign-in through ngrok

The team compared extracted lap timings with the recorded in-game timings on test footage. This validation supports the demonstrated recordings; it does not establish accuracy for all recording layouts, tracks, or video encodings.

## Current Limitations

- Only SNES Rainbow Road **150cc Time Trials** are supported by the calibrated analyzer.
- Detection depends on visible GO!/FINISH! banners and a compatible HUD layout.
- OCR-based measurements can be incomplete or approximate; not all detected coin-loss candidates represent confirmed gameplay events.
- Route optimality, drift quality, mushroom efficiency, kart-build optimization, and online multiplayer item decisions were considered but not fully implemented and verified.
- Password recovery through the Resend test sender has recipient restrictions unless a verified sending domain is configured.
- Uploaded videos and detailed analysis artifacts are stored locally on the host computer, while user accounts and saved race data are stored in Supabase.
- Temporary ngrok access depends on the host remaining online and is subject to network speeds and free-tier service limits.

## AI-Assisted Development

**ChatGPT** supported architecture, implementation, debugging, tests, integration, and documentation. **v0 by Vercel** generated the initial frontend foundation; the team revised it and connected it to working services. The initial AI-usage documentation also recorded GitHub Copilot as an in-editor assistant. AI-generated code was reviewed, tested, and corrected by the student team.

See [AI_USAGE.md](AI_USAGE.md) for concrete examples, tool limitations, validation methods, and lessons learned.
