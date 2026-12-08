# OneLife — University Student Support Platform

One conversation. One shared case. The right support, connected.

A frontend proof of concept created during a one-hour ServiceNow Co-Innovation Day challenge. OneLife illustrates how a university could coordinate student support across 12 departments instead of requiring students to navigate separate service channels. Built primarily by Akshansh Sharma with AI-assisted development, according to the project author's account.

## Run locally

Requires Node.js compatible with Vite 8 (20.19+ or 22.12+).

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Architecture

```mermaid
flowchart TD
  A[index.html] --> B[src/main.js: hash router and views]
  B --> C[src/state.js: shared demo data and event bus]
  B --> D[src/icons.js]
  B --> E[src/toast.js]
  B --> F[Student intake and support plan]
  B --> G[Department queues and case detail]
  B --> H[Admin overview and network]
  C --> B
```

| File | Responsibility |
| --- | --- |
| `index.html` | Application, notification and modal mount points |
| `src/main.js` | Hash routing, DOM rendering, scripted intake and view event handlers |
| `src/state.js` | Department definitions, seeded cases, messages, demo metrics and pub/sub events |
| `src/icons.js` | Reusable SVG icons |
| `src/toast.js` | Transient notifications |
| `src/styles.css`, `src/app.css` | Shared styling and application layouts |

## Demo walkthrough

1. Open the student landing page and start a guided support conversation.
2. Choose or enter concerns; the Gemini mode proposes support signals and follow-up questions; static mode uses scripted branches and keywords.
3. Review the summary and the representative shared support case `STU-10482`.
4. Explore its departmental tasks, support plan and messaging.
5. Open department dashboards and the administrator overview to see coordinated work and illustrative metrics.

## Prototype boundaries

- Vanilla JavaScript, HTML, CSS and Vite; no backend or database was required for the original challenge. The upgraded version adds one optional serverless endpoint.
- Intake optionally calls a Gemini-backed serverless classifier; the original rule-based conversation remains available as a fallback. Case creation currently demonstrates a seeded case rather than persisting a new record for each conversation.
- Role-specific screens are demonstrations, not authentication or server-enforced authorization.
- Case data, sentiment confidence, dashboard metrics and messages are illustrative. Changes are in browser memory and reset on reload.
- Do not enter real student information. This is not a clinical assessment or a production support service.

## Future production considerations

Persistent case/task storage, authenticated role and field-level access, consent and audit logs, validated routing, human review for sensitive concerns, and automated integration tests. These are proposed extensions, not features claimed for the original prototype.

## Optional Gemini upgrade (December 2026)

The original one-hour prototype remains available on static hosting. To enable AI intake, import this repository into Vercel, select Vite, and configure `GEMINI_API_KEY` (server-only), `GEMINI_MODEL` (optional), and `VITE_AI_ENABLED=true` (public build flag). Redeploy after changing variables. For local full-stack development use `npx vercel dev` with local environment variables; `npm run dev` alone serves only the frontend. Never prefix the API key with VITE_ or commit it.

`src/intake.js` sends up to eight fictional messages to `POST /api/intake`; `api/intake.js` calls Gemini with a structured JSON schema, validates allowed signals and returns a follow-up or readiness flag. On failure the browser uses its original scripted intake. Confirmation still opens the seeded case demonstration, not a dynamically persisted case. The public endpoint has no authentication or rate limiting; configure provider quotas and access protection before sharing an AI-enabled deployment. Do not enter real personal or medical details. Live Gemini calls and deployment require user configuration and have not been verified.
