# AI Usage Documentation — KartScope

**Course:** Software Engineering with AI
**Project:** KartScope — Mario Kart 8 Deluxe Time Trial Analyzer
**Team:** Drew Strickland and Anna Kim
**Updated:** December 6, 2026

## Purpose and Responsibility

This document explains how generative AI tools contributed to KartScope, where their output helped, where it failed, and how the team validated and revised it. AI was used as a development assistant, **not** as a substitute for understanding requirements, testing results, or taking responsibility for the submitted software.

KartScope's final demonstrated scope is **SNES Rainbow Road, 150cc Time Trials**, with video-derived **lap-performance and coin-management** scoring, user accounts, saved race history, and a Skill Progression dashboard. Broader scoring ideas were explored but were not all implemented.

## AI Tools Used

### ChatGPT (OpenAI) — primary development assistant

ChatGPT contributed throughout the project by helping the team:

- Plan a multi-language architecture connecting a Next.js frontend, Python/OpenCV video analyzer, C# scoring service, and PostgreSQL/Supabase database.
- Implement and debug Python video-analysis features, including HUD-region extraction, GO!/FINISH! detection, lap recognition, coin OCR/template matching, temporal coin estimates, and output processing.
- Develop and refine the C# performance scoring approach and interpret scoring results.
- Integrate the analysis pipeline with frontend upload, race-results, and dashboard routes.
- Build and troubleshoot authentication, saved race history, and the Skill Progression interface.
- Understand Windows PowerShell, Python environments, package management, Git branches, commits, pull requests, and merge workflows.
- Suggest edge cases, diagnose error messages, and design validation steps.
- Review security considerations such as credential handling and user-specific access to stored analyses.
- Organize documentation and explain implementation decisions.

ChatGPT was particularly effective for common web-development patterns such as database integration, login flows, and chart-based dashboards, as well as for step-by-step debugging explanations. Less-standard tasks such as detecting Mario Kart gameplay events required more trial and error.

### v0 by Vercel — initial frontend generation

v0 was used to generate an early Next.js frontend and to explore visual designs. After several iterations, it provided a foundation that the team could connect to the analysis backend.

Its limitations were visible in practice:

- Some buttons or interactive-looking components had no meaningful behavior.
- Some labels and visual elements were decorative or irrelevant to KartScope's actual workflow.
- Initial versions felt too generic, and multiple iterations plus further manual/ChatGPT-assisted refinement were needed.
- A polished interface did not automatically provide real API integration, accurate analysis data, or complete user workflows.

The team reviewed and adjusted the generated frontend rather than treating it as a finished application.

### GitHub Copilot — in-editor assistance documented early in the project

The original October AI-usage document recorded GitHub Copilot in Visual Studio Code as an additional source of code completions, explanations, and editing suggestions. The team's final presentation focused on **ChatGPT and v0** as the main tools that shaped the final application. Copilot's inclusion here preserves the earlier disclosure without attributing major finished features to it without supporting evidence.

### Tool considered but not used as a completed project workflow

The earlier documentation mentioned **CodeRabbit** as a possible future AI code-review tool. It was a consideration, not a confirmed review tool used to produce the final project.

## Representative AI-Assisted Work and What We Learned

### 1. Scoring algorithm: domain expertise mattered

An early AI-assisted scoring draft omitted important Mario Kart gameplay considerations. Drew used a pen and notepad to define metrics that better reflected actual player skill: coin management, item decisions, lap times and consistency, drift accuracy, and the optimal racing line. The team also explored mushroom usage, shortcuts, kart-build attributes, and online multiplayer factors.

**Resolution:** The team made its own design decisions and narrowed the working, video-validated prototype to lap performance and coin management. Not every metric from the broader scoring design was implemented. This reinforced that an AI assistant may generate plausible logic without possessing the domain understanding needed to choose the best measurements.

### 2. Video analysis: plausible code still needed gameplay-based validation

ChatGPT assisted with extracting data from the Mario Kart HUD, identifying lap transitions, estimating coin counts, and integrating those measurements with the scoring pipeline. Some proposed fixes did not work on the first attempt. For example, sparse lap readings and inconsistent OCR required additional iterations and tests using multiple recordings. The team compared estimates with visible in-game times and examined analyzer outputs rather than assuming an apparently successful run was accurate.

**Resolution:** Test against real gameplay recordings, inspect intermediate measurements, and refine algorithms when observed results contradict assumptions. Report estimates and uncertain detections transparently.

### 3. Missing ten-coin case: test unusual but valid inputs

One race never reached ten coins. An implementation expected a value for time spent at ten coins; a missing or null value reached the frontend and exposed a flaw that had not appeared in earlier test races.

**Resolution:** Revise the handling of missing measurements and test cases where a player never reaches the coin cap. A program can pass ordinary examples but fail on a valid edge case.

### 4. Frontend integration: appearance did not guarantee functionality

v0 produced a useful visual starting point, but parts of the initial design were nonfunctional or irrelevant. ChatGPT helped the team refine layouts, connect actual analysis results, correct chart presentation, and handle error states.

**Resolution:** Verify every button, chart, route, and displayed measurement against the real user workflow. Demonstration values should not silently substitute for failed or missing live analysis results.

### 5. Database migration: security and data ownership required care

Anya first worked with PostgreSQL locally through Docker, then migrated the application's shared database connection to Supabase. This required more than replacing a connection string: TLS/SSL verification, environment configuration, and the relationship between existing locally saved analysis files and new database users had to be considered.

A particular concern was that old local user identifiers could overlap with identifiers in the new database, potentially associating a saved analysis with the wrong account.

**Resolution:** With ChatGPT's assistance, the team evaluated affected components, configured verified database connections, and archived previous local analysis files to reduce ownership conflicts. User-specific access was then tested using separate accounts. AI helped identify risks, but the team was responsible for implementing and verifying the safeguards.

### 6. Context fragmentation: outdated assumptions caused repeated work

Project work was discussed across multiple ChatGPT conversations. Some sessions did not reflect the latest branch or source-code changes, so proposed solutions sometimes targeted an older version of KartScope or repeated an earlier unsuccessful approach.

**Resolution:** Consolidate project history and files, give the AI current source and actual error output, and verify which branch/version is being discussed. Context should be accurate **and** handled securely: secrets and private environment variables are not appropriate materials to paste into a chat or commit to a public repository.

### 7. Remote access: environment differences exposed new issues

KartScope ran locally, but temporary public access introduced new troubleshooting. The team tried Cloudflare Tunnel before using ngrok. The Next.js development server did not reliably preserve the login flow through ngrok; a successful production build followed by `npm run start` allowed remote sign-in to work. Video uploads through the public link took longer than direct localhost uploads.

**Resolution:** Test the same workflows in the actual delivery environment, distinguish transfer time from local analysis time, and document limitations of temporary tunneling rather than claiming the app is independently hosted in the cloud.

## Review and Validation Practices

The team used the following approach rather than accepting AI-generated output at face value:

1. **Define requirements and scope ourselves.** Compare AI proposals with Mario Kart gameplay knowledge and the course deliverables.
2. **Build incrementally.** Work through the analyzer, backend scoring, frontend, authentication, and progression features in testable stages.
3. **Inspect the actual code and errors.** Use terminal logs, browser developer tools, screenshots, and intermediate output files.
4. **Validate against recordings.** Compare observed lap times and coin patterns with the analyzer's derived values on multiple supported videos.
5. **Test edge cases.** Include unsupported videos, unreadable HUD data, missing coin-cap values, and account-isolation scenarios.
6. **Review changes through Git.** Keep features on branches, verify merges, and check for uncommitted files and ignored secrets.
7. **Verify the delivered experience.** Test registration, login, analysis, saved races, and Skill Progression through both localhost and the temporary ngrok URL.

A successful build or AI explanation alone was not considered proof of correct gameplay scoring or secure application behavior.

## Strengths, Weaknesses, and Lessons Learned

| Observation | Example from KartScope | Lesson |
| --- | --- | --- |
| AI accelerates repetitive implementation | Common database, authentication, routing, and UI patterns | Use AI to reduce boilerplate, but review the integration. |
| AI depends heavily on context | Suggestions sometimes assumed outdated files or branches | Keep a single reliable, current project context. |
| AI can miss the actual cause | Some debugging suggestions repeated or initially failed | Verify hypotheses with evidence instead of trying fixes blindly. |
| Domain expertise is essential | The initial scoring framework missed gameplay-relevant metrics | Human developers must choose meaningful requirements. |
| Edge cases uncover hidden failures | A race that never reached ten coins exposed missing-value handling | Test beyond the happy path. |
| Visual polish is not equivalent to correctness | v0 produced decorative or nonfunctional elements | Test actions, routes, and real data end to end. |
| Smaller scope improves reliability | The final analyzer focused on one track and two scoring areas | Prefer validated functionality over untested breadth. |
| Deployment conditions matter | Public ngrok uploads were slower; development-mode login failed | Test the software in its real access environment. |

## AI Contribution Statement

AI tools materially accelerated KartScope's development, from early design and prototype code to debugging, integration, and documentation. The team supplied the application requirements, selected and refined the meaningful gameplay metrics, evaluated implementation tradeoffs, tested output against real recordings, and resolved failures uncovered by testing. The final code, design choices, documentation, and claims of functionality remain the responsibility of the student developers.
