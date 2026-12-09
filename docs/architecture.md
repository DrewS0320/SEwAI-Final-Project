# KartScope System Architecture

**Project:** Mario Kart 8 Deluxe Time Trial Analyzer
**Document status:** Final-project architecture, December 8, 2026
**Validated analysis scope:** SNES Rainbow Road, 150cc Time Trial

## 1. Architecture overview

KartScope is a locally executed web application with a hosted PostgreSQL database. The browser-facing application uses **Next.js server routes** to coordinate the Python video analyzer and the C#/.NET scoring component. User accounts, saved race results, and password-reset records are stored in **Supabase-hosted PostgreSQL**. A temporary **ngrok** tunnel can make the local web server available to a grader.

The final implementation is **not** a continuously running .NET Web API backed by local Docker PostgreSQL. That was an earlier design. The current app uses the Next.js server as its application/API layer and launches the required local analysis and scoring programs.

```mermaid
flowchart TD
    U[Player's browser] --> N[Next.js UI and server routes]
    G[External reviewer] --> T[ngrok HTTPS tunnel]
    T --> N
    N -->|Video upload, analysis request| P[Python analyzer: OpenCV / Tesseract]
    P -->|Measurements and JSON outputs| F[Local video-analysis results directory]
    N -->|Analysis data and scoring request| C[C# / .NET performance scorer]
    C -->|Score and category results| N
    F -->|Local analysis files| N
    N <-->|Account and saved race records over TLS| DB[(Supabase PostgreSQL)]
    N -->|Password-recovery email request| E[Resend]
    N -->|Race dashboard and analysis response| U
```

## 2. Technology stack and responsibilities

| Component | Technology | Responsibility |
|---|---|---|
| Web interface | Next.js 16, React, TypeScript, Tailwind CSS | Login, upload, dashboard, analysis views, race history, progression, scoring explanation |
| Visualization | Recharts | Lap and coin charts, performance/progression displays |
| Application/API layer | Next.js Node.js server routes | Receive uploads, run analysis and scoring, return results, handle accounts and saved records |
| Video processing | Python, OpenCV, NumPy, Tesseract OCR | Read sampled gameplay frames, detect HUD elements, estimate lap times and coin values |
| Scoring | C# / .NET | Compute lap/coin-based performance scores and classifications from extracted metrics |
| Persistent data | PostgreSQL on Supabase | Store users, saved race summaries, JSONB analysis data, and password-reset records |
| Authentication | Application-managed password hashes and JWT-based sessions | Authenticate users and protect their saved information |
| Email recovery | Resend | Send recovery emails; testing configuration may restrict recipients |
| Remote access for grading | ngrok | Forward public HTTPS traffic to the locally running Next.js server |
| Version control | GitHub / Git | Code history, pull requests, documentation, individual AI audit logs |

## 3. End-to-end analysis flow

1. A user signs in and uploads a supported gameplay recording using the browser.
2. The Next.js upload route validates the request and writes the uploaded recording to the host's local file system.
3. The server starts the Python analyzer as a local process. The analyzer samples frames, uses calibrated GO!/FINISH! references and HUD regions for SNES Rainbow Road, and writes analysis outputs such as JSON and timeline data.
4. The server invokes the C#/.NET scorer with the extracted measurements. The final validated Time Trial scoring model evaluates **lap performance** and **adjusted coin management**. Where measurements cannot be established, the application should distinguish unavailable/partial results from verified values.
5. The Next.js route assembles the score, estimated lap and coin metrics, and limitations into the response displayed by the frontend.
6. Saved races are associated with the authenticated user in PostgreSQL; subsequent history and Skill Progression views read the saved results. Uploaded video files and detailed processing artifacts remain on the local analysis host.

**Communication boundaries:** Browser-to-server communication uses HTTP(S); Next.js invokes Python and .NET locally rather than calling them through independently hosted services; server-to-database communication uses a PostgreSQL connection; rendered dashboard data is delivered through application routes. The local file-system dependency makes this design unsuitable for an ordinary ephemeral/serverless deployment without further changes.

## 4. Scoring and measurement boundaries

The active Time Trial model uses normalized weights of **two-thirds lap performance and one-third adjusted coin management** (`TrialLapWeight = 0.30`, `TrialCoinWeight = 0.15`, divided by their sum). Coin measurements include a time-weighted average; identified coin-loss *candidates* may produce bounded penalties. The analyzer's OCR-derived values are estimates, not official telemetry.

The C# service also contains helper methods for future route, item, mushroom, drift, kart-build, and online multiplayer scoring. Their presence in source code **does not mean the final video pipeline measures or supports them**.

## 5. Database and security boundaries

The checked-in SQL schema contains three main tables: `users`, `race_results`, and `password_reset_tokens`. `race_results.user_id` and `password_reset_tokens.user_id` reference a user and cascade on deletion. Saved race analysis is stored in a JSONB field alongside indexed, structured metadata. The database-design document describes the exact declared columns and constraints.

Passwords are represented by hashes rather than plaintext columns. Application routes are responsible for enforcing authenticated ownership of race data; the schema file alone does not establish PostgreSQL row-level security. Connection strings, JWT secrets, email API keys, and ngrok tokens are private runtime configuration, not repository contents.

## 6. Engineering decisions and rationale

| Decision | Rationale and trade-off |
|---|---|
| Limit validated footage to one track/mode | Calibrated HUD layout and reference templates can be checked against real recordings; support is intentionally narrow. |
| Orchestrate analysis in Next.js server routes | Simplifies local integration with the frontend; requires a persistent Node.js host with Python/.NET installed. |
| Keep Python and C# as separate components | Python/OpenCV is suited to image extraction, while C# preserves the team's scoring implementation and test suite. Process startup and file exchange add overhead. |
| Use Supabase PostgreSQL instead of Docker for the final shared app | Gives accounts and saved results a shared persistent store; requires credentials and network access. |
| Use JSONB for detailed race analysis | Accommodates evolving metrics without a separate relational column for each metric; schema-level validation of JSONB contents is limited. |
| Label uncertain OCR/coin events as estimates/candidates | Avoids presenting noisy HUD readings as authoritative gameplay events. |
| Use ngrok for temporary evaluation | Allows access to a Windows-hosted app without a permanent cloud deployment; availability depends on the computer and tunnel remaining online. |
| Focus the final score on lap and coin metrics | Uses measurements actually supported by the analyzer rather than assigning unsupported scores to unimplemented categories. |

## 7. Deployment constraints and limitations

- The analyzer requires the supported SNES Rainbow Road capture layout and detectable race markers.
- The production demonstration requires an awake Windows host, a running Next.js server, local Python and .NET dependencies, and, for public access, an active ngrok tunnel.
- Long videos and remote uploads take additional processing/transfer time.
- Some OCR/coin data can be missing or imprecise, especially near HUD transitions.
- Email recovery may be limited by the configured Resend sender/recipient policy.
- There is no claim of general multi-track support, permanent uptime, or comprehensive end-to-end automation.

**Related documentation:** [Requirements](requirements.md) · [Database design](database-design.md) · [Testing](testing.md) · [Setup](setup.md) · [Database SQL](../database/schema.sql)
