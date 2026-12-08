# KartScope - Individual AI Audit Log

**Student:** Drew Strickland  
**Course:** Software Engineering with AI  
**Project:** KartScope - Mario Kart 8 Deluxe Time Trial Analyzer  
**Updated:** December 8, 2026  
**Repository:** https://github.com/DrewS0320/SEwAI-Final-Project  
**Related files:** [AI_USAGE.md](../AI_USAGE.md) | [README.md](../README.md)

This individual log records how I used ChatGPT and v0 during KartScope development, the limitations I encountered, and the checks I performed. Activity descriptions are reconstructed from project conversations and observed results; cited commits identify related changes, while recorded verification varies by change. My teammate's implementation work is not presented as my own.

## 1. My role and AI tools

My primary work centered on defining the Mario Kart performance criteria, developing and validating video-analysis/scoring behavior, integrating the analyzer with the frontend, refining the interface, testing new recordings, debugging, Git workflows, and making KartScope accessible remotely for final evaluation. I used **ChatGPT** for design ideas, code and integration suggestions, diagnosis, PowerShell/Git guidance, and documentation. **v0 by Vercel** generated an initial frontend that I evaluated and iterated on with further ChatGPT-assisted work.

My teammate worked extensively on PostgreSQL/Supabase, account registration and authentication, ownership protection, race history, and Skill Progression. I participated in testing integrated features, but I do not attribute her implementation commits to myself.

## 2. How AI accelerated work - and where it failed

| Stage | Where AI accelerated my work | Failure or limitation I encountered | What I personally checked or changed |
| --- | --- | --- | --- |
| Scoring requirements | ChatGPT helped sketch categories, weights, and a C# scoring structure. | The initial ideas overlooked important high-level Mario Kart gameplay knowledge. | I wrote my own criteria on paper (coins, items, racing line, drift accuracy, lap pace and consistency), and ultimately narrowed scope to measurable Time Trial metrics. |
| Video HUD extraction | ChatGPT helped construct OpenCV/Tesseract/template matching and frame sampling. | Lap timer OCR and changing HUD readings were unreliable. | I recorded gameplay, compared computed splits with in-game timing, and revised recognition logic. |
| Coin processing | ChatGPT assisted with temporal smoothing and time-weighted coin measurements. | Individual noisy readings could create false loss events; a race never reaching ten coins exposed a missing-value bug. | I reviewed coin timelines, treated loss events as candidates, and corrected the missing-ten-coin behavior. |
| Additional race testing | ChatGPT suggested a lap recovery fallback. | The first fix was not sufficient for a previously unseen race. | I tested `good_coins_bad_pace.mp4`, provided feedback, applied a revised fix, and checked that all three lap transitions and scores appeared. |
| Frontend from v0 | v0 provided a usable React/Next.js visual foundation far faster than designing from scratch. | Some controls did nothing; some labels were arbitrary; initial designs felt bland. | I iterated on layouts and helped replace placeholders, improve chart readability, and link actual analysis outputs. |
| Integration and patches | ChatGPT explained route structure, JSON mapping, patch scripts and Git commands. | Some generated installer scripts failed or used stale file context. | I inspected terminal errors, retested fixes, and used branches/PRs rather than assuming generated patches were correct. |
| Temporary deployment | ChatGPT guided ngrok setup and browser debugging. | Cloudflare access failed; Next.js development mode behaved incorrectly through ngrok; uploads were slow. | I checked the browser Network/Console tabs, built for production, confirmed remote login, and successfully analyzed a video through ngrok. |

## 3. Reconstructed activity log - Drew's work

**Prompt record:** Requests below are representative paraphrases. The v0 prompt is a suggested example from the project discussions, not a confirmed verbatim transcript of what was submitted to v0.

### D01 - Mario Kart metrics and C# scoring design (October-November)

- **Tool / representative request:** ChatGPT; develop a performance scoring system with weighted race-performance categories and C# methods.
- **AI output / acceleration:** Proposed scoring categories, weighting approaches, code organization, and example scoring calculations.
- **Problem:** The early proposal was plausible but missed gameplay techniques and strategic factors known to experienced Mario Kart players.
- **My decision:** I created my own written list of desired metrics, including coin management, item strategy, optimal racing line, drift accuracy, and lap consistency. I separated an ambitious conceptual scoring model from what the video analyzer could measure accurately.
- **Verification:** Compared proposed weights and inputs against my own game knowledge and the working C# service. See [scoring integration commit `0903f64`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/0903f64) and `backend/`.

### D02 - Time Trial scope and race/HUD boundaries (November)

- **Tool / representative request:** ChatGPT; identify GO!/FINISH! markers, lap transitions, and coin digits from SNES Rainbow Road gameplay.
- **AI output / acceleration:** Suggested Python OpenCV/Tesseract logic, ROI/template matching, automated race boundaries, and estimated lap splits.
- **Problem:** HUD OCR could misread digits; race timer estimates were less reliable than official on-screen results.
- **My validation:** Recorded real runs and compared computed results with the game's official timings. One verified example had **1:39.606** official total and official laps **35.407 / 32.064 / 32.134 seconds**, versus analyzer estimates **35.400 / 32.019 / 32.187 seconds**.
- **Related commits:** [video pipeline commit `275f024`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/275f024), [analysis enhancement commit `5023a09`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/5023a09).

### D03 - Coin temporal detection and scoring inputs (November)

- **Tool / representative request:** ChatGPT; stabilize noisy coin readings and calculate meaningful race-long coin metrics.
- **AI output / acceleration:** Assisted with template-based coin recognition, temporal smoothing, coverage reporting, average coin count, time at maximum coins, and candidate coin losses.
- **Problem:** A HUD coin decrease did not prove a hit or identify its cause; readings could be ambiguous near transitions.
- **My validation:** Compared CSV/timeline output with race recordings and inspected candidate changes. A temporal revision improved reported coin-data coverage to approximately **89.6%** on the tested race. We presented loss detections as **unconfirmed candidates**.
- **Related commits:** [analysis enhancement `5023a09`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/5023a09); `video-analysis/`.

### D04 - v0-generated frontend and its limitations (November 22-23, approximate)

- **Tools:** ChatGPT supplied UI design guidance; v0 by Vercel was used to generate frontend source.
- **Suggested v0 prompt (not a verified transcript):**

> Build a polished Mario Kart 8 Deluxe Time Trial Performance Analyzer using Next.js, React, TypeScript, and Tailwind CSS. Create a racing-inspired, dark-themed application with a homepage, video upload screen, and interactive results dashboard. Include overall performance scores, lap-time charts, coin timelines, coin distributions, world-record comparisons, and personalized improvement suggestions. Support two demonstration races: Good Race (85/100) and Bad Race (42/100). Use reusable components and structured TypeScript data interfaces. The dashboard will eventually consume real JSON generated by our Python analyzer and C# scoring backend. Focus on the frontend. Do not implement fake video processing, authentication, or scoring logic.

- **AI output / acceleration:** Produced much of the first interface structure and visuals, which I integrated into the existing project.
- **Problem:** Several iterations were visually bland; controls or decorative labels could look meaningful without functioning; actual analyzer outputs were not automatically wired into the generated design.
- **My validation:** Opened every principal page, tested Good vs Bad demo navigation, and worked through chart, landing-page, navigation and upload changes. I specifically observed an early bug where switching demo races did not change the analysis.
- **Related commits:** [v0 integration `3d3e860`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/3d3e860), [frontend polish `f87e6fd`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/f87e6fd).

### D05 - Video upload and live dashboard integration (November)

- **Tool / representative request:** ChatGPT; connect a Next.js upload form to the Python analyzer and C# scoring output, preserve real-vs-demo data separation.
- **AI output / acceleration:** Suggested `POST /api/analyze`, analysis routes, JSON mapping, progress/error handling, and demo dashboard integration.
- **Problems:** Initial UI showed demo results when selecting different races; malformed MP4 uploads and unsupported tracks needed clear failures rather than fake output.
- **My validation:** Uploaded valid Rainbow Road videos; checked that good and bad races showed distinct data, that an uploaded race reached a corresponding results page, and that invalid/corrupt/unsupported files surfaced an error. Error examples included missing GO/FINISH markers, unreadable MP4 metadata, and invalid official-time format.
- **Related commits:** [integration `3d3e860`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/3d3e860), [dashboard metrics `015523c`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/015523c), [invalid video handling `1ce2bfe`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/1ce2bfe).

### D06 - Lap recovery on a new video (late November)

- **Tool / representative request:** ChatGPT; troubleshoot a valid race that did not have all three lap boundaries detected.
- **AI failure:** First patch did not fully fix the sparse or difficult HUD readings.
- **My verification/correction:** Re-ran the additional `good_coins_bad_pace.mp4` video after a second iteration. The improved analyzer detected all laps, and the resulting performance example was **73/100 overall**, with **69.1** lap and **79.5** coin category scores.
- **Evidence:** `video-analysis/` and the resulting analyzer/UI tests; the original patch artifacts were tested outside the public Git commit log.

### D07 - Missing-ten-coins edge case (late November-early December)

- **Tool / representative request:** ChatGPT; fix an analyzed race that never reached 10 coins and caused a missing metric to break the frontend.
- **AI failure / oversight:** The code assumed a ten-coin milestone would exist in every race; that assumption was not challenged in early runs.
- **My verification/correction:** Identified the problem with an actual race and revised handling so an absent milestone is presented as unavailable rather than causing the analysis page to fail.
- **Evidence:** Integration behavior and related frontend patch history.

### D08 - UI quality, video preview and patch debugging (November)

- **Tool / representative request:** ChatGPT; inspect frontend weaknesses and improve chart quality, navigation, validation, recommendations, and video preview.
- **AI failure:** A number of generated PowerShell patch installers encountered syntax/hash/path problems; proposed code sometimes assumed stale local files.
- **My verification/correction:** Inspected PowerShell output and screenshots, corrected/reapplied fixes, and checked that UI pages and media preview displayed as intended. A `calc(100% - 24px)` video width plus side margins was used for the upload preview.
- **Related commits:** [frontend polish `f87e6fd`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/f87e6fd), [preview fix `8ef39f8`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/8ef39f8).

### D09 - Cross-team integration checks: accounts and progression (late November-December)

- **My role here:** **Integration tester/collaborator, not owner of my teammate's database implementation.**
- **AI assistance observed across the team:** ChatGPT guided implementation questions about Supabase, authentication, SSL, ownership, and Skill Progression.
- **My verification as reported:** Tested registration/login/logout, saved race persistence, race history and progression displays, and separate accounts' data isolation on the local app. Later checked that external login worked through ngrok after switching to production mode.
- **Evidence:** [user-progression PR #13](https://github.com/DrewS0320/SEwAI-Final-Project/pull/13), [merge `ff259e8`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/ff259e8).

### D10 - Temporary deployment and remote authentication (December 5-6)

- **Tool / representative request:** ChatGPT; expose KartScope temporarily for final grading and diagnose failed login through a public tunnel.
- **AI acceleration:** Explained tunnels, PowerShell commands, environment settings, browser Network inspection, and a Next.js production build.
- **AI limitation:** Cloudflare quick-tunnel attempts produced access and origin issues; some initial troubleshooting paths did not solve the problem. Later ngrok itself required a newer CLI version.
- **My verification/correction:** Confirmed localhost responded, ngrok reported online, and Next.js served GET requests. I observed an HMR WebSocket failure through the tunnel; changing `APP_URL` alone did not solve login. Running `npm.cmd run build` then `npm.cmd run start` allowed successful login through the ngrok link. Remote video analysis ultimately completed, although large video uploads were much slower.
- **Evidence:** Terminal output, Firefox Network/Console logs, and successful end-to-end behavior. This is primarily **configuration and runtime testing**, not an AI-written source-code diff.

### D11 - Final repository and documentation verification (December 6)

- **Tool / representative request:** ChatGPT; finalize README/AI usage documents, check main-branch sync, and push verified changes.
- **AI acceleration:** Drafted documentation and explained Git diff/branch checks.
- **AI failure / correction:** Draft files initially contained trailing whitespace.
- **My verification:** Used `git diff -- README.md AI_USAGE.md` to examine changes; `git diff --check` detected trailing whitespace; removed it and rechecked; used `git diff --cached --check`; committed and pushed; confirmed clean synchronization using `git status -sb`.
- **Evidence:** [documentation commit `884641e`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/884641e); terminal output showing `main...origin/main` after pushing.
- **Verification scope:** The documented `git diff` and whitespace checks apply to this documentation commit.

## 4. Change-by-change verification ledger

This ledger links identifiable changes to the manual checks observed during development. A linked commit identifies relevant source changes but does not, by itself, establish a separate automated test run, PR approval, or line-by-line review.

| Change / evidence link | How it was checked during development | Coverage or missing evidence |
| --- | --- | --- |
| [`275f024`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/275f024) - video pipeline | Played/analyzed real recorded Time Trial; compared timing against HUD/official finish. | Functional check reported; Per-commit test command not recorded. |
| [`5023a09`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/5023a09) - timing/coin improvements | Inspected lap and coin results; assessed temporal coverage and tentative loss candidates. | Functional check reported; Automated regression log not recorded. |
| [`0903f64`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/0903f64) - scoring integration | Compared scoring categories and example results with intended semantics; checked analyzer-to-score workflow. | Functionality reported; Unit-test output and line-by-line review not recorded. |
| [`6b6cada`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/6b6cada) - scoring unit tests | A branch/commit containing `PerformanceService` tests exists in the reported repo history. | Automated test result and integration into `main` not established in this record. |
| [`3d3e860`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/3d3e860) - v0 integration | Opened UI routes, evaluated demo selections and upload/results integration. | Functional check reported; Exact v0 prompt export and PR review transcript unavailable. |
| [`015523c`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/015523c) - dashboard metrics | Inspected lap chart, coin timeline and race differences in browser. | Functional check reported; Exact per-diff test transcript not recorded. |
| [`f87e6fd`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/f87e6fd) - frontend polish | Tested layout, links/navigation and observed UI behavior after patch corrections. | Functional check reported; Reviewer/CI details not recorded. |
| [`1ce2bfe`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/1ce2bfe) - invalid video errors | Tried unsupported layout/corrupt video/malformed time; observed corresponding errors. | Negative-case check reported; Formal test case names not recorded. |
| [`8ef39f8`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/8ef39f8) - preview sizing | Visually checked video preview on upload screen. | UI check reported; Cross-browser test not recorded. |
| [PR #13](https://github.com/DrewS0320/SEwAI-Final-Project/pull/13), [`ff259e8`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/ff259e8) - auth/progression merge | Tested registration, local login, account isolation, saved results and progression. | Teammate implementation; PR review and automated checks not documented here. |
| [`a5e3b8d`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/a5e3b8d) - ignored private files | Verified `git ls-files frontend/.env.local` returned no tracked file and `git check-ignore -v` matched `frontend/.gitignore`. | Specific secret-file check observed; Check applied to the current working tree only. |
| [`884641e`](https://github.com/DrewS0320/SEwAI-Final-Project/commit/884641e) - documentation | Reviewed `git diff`, detected/repaired whitespace, ran cached diff check, committed/pushed, checked `git status -sb`. | Verified by recorded terminal output. |
| Additional lap recovery / never-ten-coins patches | Re-ran previously failing race examples and checked valid/edge-case UI behavior. | Specific commit mapping not established. |

**Evidence scope:** Manual functional checks and Git checks are recorded where observed; a per-commit automated test transcript is not available for all entries.

## 5. Individual reflection

**Where AI accelerated me:** ChatGPT provided quick explanations, prototype code, integration patterns and troubleshooting steps, while v0 rapidly produced a frontend foundation. That made it possible to spend more time testing videos and iterating instead of creating every component from scratch.

**Where AI failed me:** ChatGPT needed current context, overlooked important gameplay requirements, and sometimes proposed code that did not handle noisy OCR, difficult lap transitions, missing coin milestones, or my actual local source version. v0 produced convincing but sometimes nonfunctional UI elements. Generated PowerShell patches were not always valid. The tunnel/login debugging also demonstrated that confident advice may need correction after observing real logs.

**How I verified and corrected work:** I repeatedly ran recorded races through KartScope, compared lap times with in-game measurements, inspected coin timelines, tested invalid inputs, opened UI routes, checked output files, read terminal/browser errors, and compared Git diffs before committing documentation. I treated results as provisional when extraction was uncertain. The ledger distinguishes directly observed checks from results for which no detailed test transcript was retained.

**Lesson:** AI substantially accelerated the project, but it did not replace my knowledge of Mario Kart, software design choices, debugging, testing, code review, or responsibility for the submitted result. Incremental work, current context, and **traceable verification for each change** matter more than accepting large generated patches at face value.

