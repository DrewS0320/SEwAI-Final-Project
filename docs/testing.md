# KartScope Testing and Validation

**Project:** Mario Kart 8 Deluxe Time Trial Analyzer
**Final test review:** December 8, 2026
**Validated recording configuration:** SNES Rainbow Road, 150cc Time Trial

## 1. Testing strategy

KartScope was validated at two levels:

1. **Automated C# unit tests** exercise the performance scoring service, including its input validation, component scores, weights, and boundary behavior.
2. **Manual integration and end-to-end checks** exercise the Next.js frontend, Python video analyzer, authentication, saved race data, charts, and temporary ngrok deployment with real recordings.

These levels should not be conflated: 68 passing scoring tests do **not** mean the entire application has 68 automated browser or video-analysis tests.

## 2. Automated test results

| Field | Recorded result |
|---|---|
| Test project | `MarioKart.Tests` (xUnit) |
| Source | `MarioKart.Tests/PerformanceServiceTests.cs` |
| Command | `dotnet test .\MarioKart.Tests --verbosity normal` |
| Date | December 8, 2026 |
| Backend build | `Mario Kart Game`, .NET 8 — succeeded |
| Test build | `MarioKart.Tests`, .NET 10 — succeeded |
| Total | **68** |
| Passed | **68** |
| Failed | **0** |
| Skipped | **0** |
| Duration reported | **1.3 seconds** for tests; **3.8 seconds** overall build/test command |
| Git change containing updated tests | [`7d4e4ff`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/7d4e4ff) |

**Recorded terminal summary:**

```text
Mario Kart Game net8.0 succeeded
MarioKart.Tests net10.0 succeeded
MarioKart.Tests test net10.0 succeeded
Test summary: total: 68, failed: 0, succeeded: 68, skipped: 0, duration: 1.3s
Build succeeded in 3.8s
```

**Scope of the automated suite:** Cases test race-position mapping and invalid position handling; route, online item, mushroom, drift, and kart-build scoring helpers; coin score validation; coin-loss penalty adjustment and missing candidate data; lap consistency using flying laps; Time Trial and online weighted scoring; and classification boundaries. Some helper methods belong to **future features** and are covered as standalone scoring functions, not as validated video-detected features.

The earlier test file did not compile against the evolved `PerformanceService` API. It called deleted/replaced methods such as `CalculatePerformanceScore` and `CalculateItemUsageScore`. The team updated the tests to use the actual current API, then reran the suite successfully. The scoring implementation itself did not need to be modified for this test-suite correction.

## 3. Manual test matrix

The following results reflect tests the team reported conducting during development and final integration. They are not represented as automatically replayable tests or as a comprehensive independent cross-browser/security audit.

| ID | Test / input | Expected result | Observed result / status |
|---|---|---|---|
| M-01 | Upload a supported complete SNES Rainbow Road Time Trial recording | Detect start/end and display analysis | **Pass reported:** successful end-to-end analysis and result display |
| M-02 | Compare computed lap splits to official in-game laps | Approximations should closely follow HUD timings | **Pass reported for sample:** see timing comparison below |
| M-03 | Inspect coin timeline and aggregate metrics on a recorded race | Coin values and timing statistics displayed, uncertain changes treated cautiously | **Pass reported:** timeline and average/ten-coin metrics inspected; ~89.6% temporal coverage reported on one test revision |
| M-04 | Analyze an additional valid race with difficult lap transitions | All three laps recovered or limitation clearly indicated | **Pass reported after fix:** `good_coins_bad_pace.mp4` produced three laps and an overall example score of 73/100 |
| M-05 | Analyze a race that never reaches ten coins | Results page should not crash; missing milestone shown as unavailable | **Pass reported after fix** |
| M-06 | Submit a corrupt/incomplete/unsupported recording | Show an actionable validation or processing error | **Pass reported:** unreadable MP4 and missing GO!/FINISH! cases displayed errors |
| M-07 | Enter malformed official finish time | Reject input rather than silently misinterpret it | **Pass reported:** format validation/error observed |
| M-08 | Switch example good/bad races and review visualizations | Distinct results and charts; no stale demonstration data | **Pass reported after integration corrections** |
| M-09 | Register, log in, log out, and open account-protected pages | Accounts and sessions work; protected pages require sign-in | **Pass reported** in local app |
| M-10 | Test two separate accounts and saved race history | Each account sees only its own saved data | **Pass reported** in local app |
| M-11 | Review Skill Progression and saved history | Saved race results feed charts and history views | **Pass reported** in local app |
| M-12 | Run production app through ngrok and log in remotely | Remote session and upload/analysis succeed | **Pass reported:** remote login and video analysis worked in production mode; uploads slower than localhost |
| M-13 | Build Next.js application in production mode | Compilation and route generation complete | **Pass reported** in previous final-stage build; not an automated frontend test suite |

### Timing validation against one recorded race

| Lap | In-game official time | Analyzer estimate | Signed difference |
|---|---:|---:|---:|
| 1 | 35.407 s | 35.400 s | −0.007 s |
| 2 | 32.064 s | 32.019 s | −0.045 s |
| 3 | 32.134 s | 32.187 s | +0.053 s |

The recorded official race finish time was **1:39.606**. The comparison above checks lap-boundary quality on a particular recording and does not prove frame-perfect or universal accuracy. The official finish and separately estimated splits are different measurement sources.

## 4. Known limitations and remaining coverage gaps

- The automated tests verify C# score calculations; they do **not** automate the Python OCR/video pipeline or run web-browser end-to-end flows.
- A full frontend unit-test suite, automated authentication/ownership regression suite, and automated video fixture suite have not been established from the available evidence.
- Manual checks do not establish comprehensive security penetration testing, accessibility compliance, or all-browser/codec compatibility.
- Coin-loss candidates may reflect noisy OCR rather than actual collisions; coverage and confidence vary by footage.
- Automated tests for Resend email delivery and ngrok availability were not documented. The free tunnel is not a reliable uptime guarantee.
- The available confirmation is a locally recorded successful test run; a passing GitHub CI workflow is not claimed.

## 5. Reproducing the main checks

### Automated scoring test suite

Run from repository root (requires the relevant .NET SDK):

```powershell
dotnet test .\MarioKart.Tests --verbosity normal
```

### Next.js production compilation

```powershell
cd frontend
npm.cmd run build
```

### Manual application workflow

Start the production app following [Setup](setup.md), sign in, upload a complete supported recording, inspect its lap and coin results, save the race, then inspect history and Skill Progression. For an error-path check, submit an invalid recording and confirm the app presents a helpful error rather than a fabricated score.

**Related documentation:** [Requirements](requirements.md) · [Architecture](architecture.md) · [Database design](database-design.md) · [Setup](setup.md)
