# task_plan.md — B.L.A.S.T. Master Task Plan
> Living document. Update status as phases progress.

---

## 🎯 Project Goal
Transform any CSV into an automated visual analytical report.
Users upload a CSV → receive a 100% client-side React dashboard with statistical insights, charts, PII alerts, and PDF/PNG export.

---

## 🚦 Phase Status Overview

| Phase | Name | Status |
|-------|------|--------|
| 0 | Protocol 0: Initialization | ✅ Done |
| 1 | B — Blueprint | ✅ Done |
| 2 | L — Link | ✅ N/A (no external APIs) |
| 3 | A — Architect | ✅ Done |
| 4 | S — Stylize | ✅ Done |
| 5 | T — Trigger | 🟡 In Progress |

---

## ✅ Phase 0: Protocol 0 — Initialization

- [x] Create `task_plan.md`
- [x] Create `findings.md`
- [x] Create `progress.md`
- [x] Initialize `gemini.md` as Project Constitution
- [x] Receive and document answers to 5 Discovery Questions
- [x] Define JSON Data Schema in `gemini.md`
- [x] Get Blueprint approved

> 🛑 **HALT:** No scripts will be written in `tools/` until the above conditions are met.

---

## 📋 Phase 1: B — Blueprint

- [x] Answer Discovery Question 1: North Star (CSV → visual analytics dashboard)
- [x] Answer Discovery Question 2: Integrations (PapaParse, Recharts, jsPDF, html2canvas — no external services)
- [x] Answer Discovery Question 3: Source of Truth (CSV uploaded per session)
- [x] Answer Discovery Question 4: Delivery Payload (React web app + PDF/PNG export)
- [x] Answer Discovery Question 5: Behavioral Rules (6 domain rules locked)
- [x] Define and confirm Input/Output JSON schema in `gemini.md`
- [ ] Research relevant GitHub repos and resources → log in `findings.md`
- [x] Document Blueprint in `task_plan.md`
- [/] USER approves `implementation_plan.md`

---

## 🔗 Phase 2: L — Link

- [ ] Verify all API connections
- [ ] Test `.env` credentials
- [ ] Build minimal handshake scripts in `tools/`
- [ ] Confirm all external services respond correctly
- [ ] Document results in `progress.md`

---

## ⚙️ Phase 3: A — Architect (3-Layer Build)

- [ ] Write Layer 1 SOPs in `architecture/`
- [ ] Implement Layer 2 navigation/routing logic
- [ ] Build Layer 3 atomic tools in `tools/`
- [ ] Unit-test each tool independently
- [ ] Document in `progress.md`

---

## ✨ Phase 4: S — Stylize

- [ ] Format all output payloads (Slack blocks / Notion / Email HTML / etc.)
- [ ] Build UI/Dashboard if required
- [ ] Present stylized results to USER for feedback

---

## 🛰️ Phase 5: T — Trigger

- [ ] Move finalized logic to production cloud
- [ ] Set up triggers (Cron / Webhook / Listener)
- [ ] Finalize Maintenance Log in `gemini.md`
- [ ] Mark project as COMPLETE
