# KartScope Development and Demo Setup

**Supported workflow:** Windows PowerShell, locally hosted Next.js + Python + .NET, Supabase PostgreSQL.
**Updated:** December 8, 2026

The earlier version of this document described Docker PostgreSQL as a prerequisite. **Docker is not required to run the final shared KartScope application:** the submitted version uses a Supabase-hosted database. The repository may retain Docker-related files from the initial design.

## 1. Prerequisites

- Git, Node.js and npm.
- Python 3.12 with the dependencies listed in `video-analysis/requirements.txt`.
- Tesseract OCR installed and available to the analyzer.
- A compatible .NET SDK for the C# scoring project; the final automated test project targets .NET 10, so running those tests requires the appropriate .NET 10 SDK/runtime as well.
- Authorized Supabase PostgreSQL connection settings and the application's private authentication secret.
- Optional: an ngrok account/agent for temporary public access.

The calibrated video analyzer also needs the reference files already included in `video-analysis/`, such as `rois.json`, `go_reference.png`, and `finish_reference.png`.

## 2. Clone the repository

```powershell
git clone https://github.com/DrewS0320/SEwAI-Final-Project.git
cd SEwAI-Final-Project
```

## 3. Configure Python

Create a local virtual environment from the repository root, and install video-analysis requirements:

```powershell
python -m venv .venv
& ".\.venv\Scripts\python.exe" -m pip install -r "video-analysis/requirements.txt"
$env:KART_PYTHON = (Resolve-Path ".\.venv\Scripts\python.exe").Path
```

Ensure Tesseract OCR can be found by the analyzer. When opening a new PowerShell terminal, set `KART_PYTHON` again if needed; environment variables set with `$env:` are scoped to that terminal session.

## 4. Configure database access and private environment variables

The final application uses Supabase PostgreSQL. Its schema is documented in [`database/schema.sql`](../database/schema.sql); the shared deployment already uses a configured database. Obtain live connection credentials through a secure channel rather than adding them to Git.

Create `frontend/.env.local` with suitable locally supplied values:

```dotenv
DATABASE_URL=postgresql://USERNAME:PASSWORD@POOLER_HOST:5432/postgres
AUTH_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
RESEND_API_KEY=REPLACE_WITH_YOUR_RESEND_KEY
EMAIL_FROM=onboarding@resend.dev
APP_URL=http://localhost:3000
```

The application references a local Supabase CA certificate for TLS verification (`frontend/supabase-ca.crt`). Ensure your runtime uses the certificate and database host/port configuration appropriate to your Supabase instance. Email recovery may be limited by Resend's test sender configuration.

Create a random `AUTH_SECRET` if a new local environment requires one:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Do **not** commit `.env.local`, database passwords, access tokens, or recovery-service credentials.

## 5. Install and run the frontend

From the same PowerShell window in which `KART_PYTHON` is configured:

```powershell
cd frontend
npm.cmd install
npm.cmd run build
npm.cmd run start
```

Open <http://localhost:3000>. Run `npm.cmd run build` again when you change application source or public-origin configuration before restarting production mode.

Development mode can be started with `npm.cmd run dev`; however, the team used the **production build** for the ngrok demonstration because remote sign-in was unreliable behind the tunnel with development-mode WebSockets.

## 6. Optional temporary public demonstration

The host computer must remain powered on, online, and running KartScope. In a second PowerShell window, start ngrok using the domain assigned to the operator's own account. The team's evaluated command was:

```powershell
ngrok http --domain=overtone-easel-rural.ngrok-free.dev 3000
```

For this public origin, the team set `APP_URL=https://overtone-easel-rural.ngrok-free.dev` in `frontend/.env.local` and rebuilt the production frontend. Another ngrok account must use its own assigned domain and corresponding `APP_URL`.

**Limitations:** The service is not always online, uploads may be slow over a tunnel, and ngrok free-tier traffic limits may apply. Avoid exposing confidential recordings or credentials. Press `Ctrl+C` in each terminal to stop its process.

## 7. Automated verification

From a PowerShell terminal in the repository root:

```powershell
dotnet test .\MarioKart.Tests --verbosity normal
```

The final submitted test version completed with **68 passed, 0 failed, 0 skipped** on December 8, 2026. To verify the frontend independently, run `npm.cmd run build` inside `frontend/`.

A Next.js production build is not a replacement for unit tests. The scoring tests do not automatically cover browser interaction, authentication, or video extraction; those are documented separately in [Testing](testing.md).

**Related documentation:** [Requirements](requirements.md) · [Architecture](architecture.md) · [Database design](database-design.md) · [Testing](testing.md)
