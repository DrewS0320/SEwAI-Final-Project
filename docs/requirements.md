# KartScope Requirements

**Project:** Mario Kart 8 Deluxe Time Trial Analyzer
**Baseline:** Final demonstrated prototype, December 8, 2026

## 1. Purpose and scope

KartScope allows a player to upload a supported Mario Kart 8 Deluxe recording, examine extracted race measurements and a performance score, and save results to an account for comparison over time. The validated analyzer configuration is **SNES Rainbow Road, 150cc, Time Trial**. Features beyond that scope are not represented as completed requirements.

## 2. Functional requirements

| ID | Requirement | Acceptance condition / evidence of behavior |
|---|---|---|
| FR-01 | Account registration and login | A new user can create an account and sign in; authenticated pages become available. |
| FR-02 | Session and account protection | A user can log out; protected routes and another user's saved race records are not exposed to an unrelated account. |
| FR-03 | Upload supported recordings | The user can select and submit gameplay footage through the web interface. |
| FR-04 | Reject unsupported or invalid input | Empty, corrupt, unplayable, or incorrectly formatted uploads return a meaningful error rather than invented analysis results. |
| FR-05 | Find race boundaries | The analyzer uses calibrated GO!/FINISH! indicators to locate the race interval on a compatible recording. |
| FR-06 | Estimate lap performance | Extract estimated lap times and present lap analysis for a valid three-lap recording, with incomplete/uncertain results identified where necessary. |
| FR-07 | Analyze coin management | Produce a coin-count timeline and meaningful metrics such as average coins and time at ten coins when supported by the recording. |
| FR-08 | Handle coin edge cases | A race that never reaches ten coins must not cause the analysis page to fail; absent values must be represented as unavailable. |
| FR-09 | Produce a performance score | The C# scoring component computes an interpretable Time Trial result based on supported lap and coin categories. |
| FR-10 | Explain limitations | Show useful warnings when a score, metric, or recognized event is uncertain or unavailable; coin-loss detections are candidates, not confirmed collisions. |
| FR-11 | Present analysis visually | Display lap statistics, coin timeline, scores, and improvement information on the analysis dashboard. |
| FR-12 | Save and retrieve races | An authenticated user can save a result, view their own history, and open a previously saved race. |
| FR-13 | Show progression | Saved results contribute to the user's Skill Progression charts, including score and finish-time views. |
| FR-14 | Provide demo content and methodology | The interface has example races and an explanation of the scoring approach without misrepresenting demo data as newly analyzed footage. |
| FR-15 | Password recovery flow | The application provides an email-based recovery mechanism, subject to the configured email provider's delivery restrictions. |

The listed functions reflect the final feature set described in the repository and the team's reported manual demonstrations; they are not a claim that every function has an automated regression test. See [Testing](testing.md).

## 3. Nonfunctional requirements

| ID | Quality attribute | Requirement / practical acceptance criterion |
|---|---|---|
| NFR-01 | Security | Passwords are stored as hashes; application secrets remain outside Git; server-side routes enforce account-specific access to stored results. |
| NFR-02 | Data integrity | The database enforces primary keys, unique email addresses, foreign-key ownership, valid score bounds, and positive finish times. |
| NFR-03 | Accuracy and transparency | The application distinguishes official/manual timing from estimates; OCR uncertainty and candidate coin-loss detections are clearly qualified. |
| NFR-04 | Reliability | Invalid uploads and missing coin metrics produce manageable failure/partial-result states rather than misleading success. |
| NFR-05 | Usability | Main navigation and results screens provide understandable information, actionable errors, and accessible analysis from the browser. |
| NFR-06 | Maintainability | Frontend, video analysis, scoring, tests, schema, and documentation are separated in source control. |
| NFR-07 | Testability | C# scoring behavior is covered by a runnable xUnit automated test project; manual workflows are documented separately. |
| NFR-08 | Reproducibility | Repository instructions describe the runtime dependencies, local startup process, database configuration, and test command. |
| NFR-09 | Performance | An upload should complete or return an actionable error within the processing limits of the local host; no universal latency guarantee is claimed for large videos or ngrok transfers. |
| NFR-10 | Deployment visibility | Documentation clearly states that the public demo is a temporary tunnel to a locally hosted application, not an always-on managed service. |

## 4. Explicit exclusions and constraints

- No validated general support for tracks other than SNES Rainbow Road or modes other than 150cc Time Trial.
- No verified automated detection/scoring of optimal racing lines, mushroom timing, drift quality, build suitability, or competitive online item strategy in the final video pipeline.
- No assurance that every supported-looking video codec or HUD variant will be processed successfully.
- The free ngrok deployment has availability and throughput limitations; remote accessibility requires the local host to remain running.
- Password-reset email delivery depends on the external sender configuration.

## 5. Requirements-to-evidence summary

| Evidence source | Requirements supported |
|---|---|
| Recorded end-to-end application tests | FR-01–FR-14, with limitations documented in [Testing](testing.md) |
| `MarioKart.Tests/PerformanceServiceTests.cs`, 68/68 passing on Dec. 8, 2026 | FR-09, selected NFR-03, NFR-07 |
| `database/schema.sql` | NFR-01 (schema hash fields only), NFR-02 |
| Next.js production build and ngrok login demonstration | NFR-05, NFR-08, NFR-10 in the tested environment |

**Related documentation:** [Architecture](architecture.md) · [Database design](database-design.md) · [Testing](testing.md)
