# Pilot pre-clearing test plan (step by step)

Status: **plan, not executed.** This document lists the tests that must pass before the pilot data clearing is approved. It does not approve the clearing, a deletion, a pause of cron jobs, or any production write. Clearing stays gated by `docs/pilot-data-wipe-plan.md` section 7.

## 0. Scope and rules

- **Target:** production Supabase project `rkwxdqludtdzbpuftsvi` (`DOST02-ITSMART`).
- **Frontend under test:** commit `728c85e`, Vercel production deployment `dpl_ESjARtiVHygSbHRvkcaPKDykWwZG`, at `itsmart-dost02.vercel.app`. Record the build you test here: ____________
- **Test accounts only:** `admintest@gmail.com` (administrator), `supporttest@gmail.com` (support staff), `usertest@gmail.com` (general user). Do not use `theneilcruz@gmail.com` or any other real person's account.
- **Reads first.** Run read-only checks before any write. A write needs its own approval. Writes use only records whose title starts `[ITSMART TEST]` and contain synthetic text.
- **No secrets in chat, notes or screenshots.** Passwords, temporary passwords, tokens and session cookies stay out. Report PASS/FAIL, role, build, and a sanitized error only.
- **Stop and ask** if an account can't sign in, a temporary password is lost, a write's outcome is unclear, an unexpected record appears, or production differs from this plan. Do not retry an uncertain write.

Result key: **P** pass, **F** fail, **N** not run, **B** blocked (write up the reason).

---

## Part 1. Prerequisites: open items from earlier reviews

These items are open in the repo. Each must be closed or explicitly accepted before Part 3.

| ID | Check | How | Expected | Result |
| --- | --- | --- | --- | --- |
| P1 | Signed-in role matrix | Run `artifacts/itam/scripts/password-gate-signed-in-check.mjs` from your machine (command in `docs/password-gate-phase3-review.md` section 18). Send back the PASS/FAIL list. | 0 FAIL. The 2026-11-24 run gave 16 pass, 0 fail, 2 notes. Re-run on the current build. | |
| P2 | Realtime check (review item 4.7) | Subscribe as the general-user test account to `notifications` and `profiles`, then change a business row. | No business events reach the general user. A full session receives its own notification (positive control). Send results. | |
| P3 | Live password change on a second account | Confirm one completed change beyond `usertest`. Earlier evidence was `test4@gmail.com` (2026-11-21). | At least one more live change confirmed, or accepted in writing as a gap. | |
| P4 | `usertest` state | Read-only query on `password_gate_state` and `profiles` for `usertest`. | `phase = cleared`, `must_change_password = false`. | |
| P5 | Lockout behaviour | Confirm the 429 "Too many sign-in attempts" message appears, then clears after the wait. | Shown and cleared. The throttle is per email (accepted decision). | |
| P6 | Production URL reachable | Open `itsmart-dost02.vercel.app` signed out, in a normal browser and a private window. | Login page loads. If Vercel SSO is in front, record that. | |
| P7 | Backup position | Decide what counts as a backup before any wipe. The readiness findings say "verified backup", but the wipe plan says no backup steps by instruction. | A written decision. This is a **blocker** until it is recorded. | |
| P8 | Old project `DOST2-ITASM` | Export a final backup, then pause or delete it, as the smoke checklist says. | Decision and export recorded. | |
| P9 | Retained administrator | Name the one administrator to keep, by exact email (not recorded in repo). | Named in writing. Inactive administrators are not retained by default. | |

---

## Part 2. Automated checks (run on the repo, no production access)

Run these from a clean checkout at commit `728c85e`. Use the repo's installed binaries (see the notes in `docs/`).

| ID | Step | Expected | Result |
| --- | --- | --- | --- |
| A1 | `pnpm install --frozen-lockfile` at the repo root. If it fails on overrides, use `--no-frozen-lockfile --ignore-scripts --filter "./artifacts/itam..."` and restore `pnpm-lock.yaml`. | Installs without changing the lockfile. | |
| A2 | From the repo root: `./node_modules/.bin/tsc -p artifacts/itam/tsconfig.json --noEmit` | Exit 0. | |
| A3 | `cd artifacts/itam && ./node_modules/.bin/vitest run` | All test files pass (41 files and 425 tests at `728c85e`). This includes the local PGlite test for the visibility rules and the new asset-scope test. | |
| A4 | `cd artifacts/itam && ./node_modules/.bin/vite build --config vite.config.ts` | Exit 0. Build output contains the CSS for the logo filter classes. | |
| A5 | Run the role matrix (P1) against the live project. | Matches P1. | |

---

## Part 3. Authentication and sessions (live, per role)

Sign in with each test account in a separate browser profile or private window. Record PASS/FAIL per step.

| ID | Role | Step | Expected | Result |
| --- | --- | --- | --- | --- |
| AU-01 | Admin | Sign in with `admintest`. | Dashboard opens. No redirect loop. | |
| AU-02 | Support | Sign in with `supporttest`. | Dashboard opens. | |
| AU-03 | General | Sign in with `usertest`. | Dashboard opens. | |
| AU-04 | All | Wrong password, five times. | Error message, then the throttle message. Clears after the wait. | |
| AU-05 | All | Open `/register`. | Redirects to the login page. Public sign-up is disabled. | |
| AU-06 | All | Sign out, then open `/dashboard` directly. | Returns to the login page. | |
| AU-07 | Admin | Create a test user (User Management). | A one-time temporary password dialog appears once and can be copied. Do not record the password. This is a write: needs approval first. | |
| AU-08 | Admin | Reset a test user's password. | A new one-time dialog appears. The user is asked to change it at next sign-in. Write: needs approval. | |
| AU-09 | Admin | Reset a user who is signed in. | That user is pushed to change the password. Write: needs approval. | |
| AU-10 | General | Use a flagged account (if one exists) to sign in. | Forced to change password. After the change, normal access resumes. | |

---

## Part 4. Role visibility and access (live)

Visibility rule (decision 2026-11-24): general users and support staff see all profiles. Administrators and support staff see all assets. General users see only their assigned assets. Everyone sees all tickets. Support can assign tickets to other staff. Administrators have full access.

### 4a. Profiles and people

| ID | Role | Step | Expected | Result |
| --- | --- | --- | --- | --- |
| VI-01 | General | Open a ticket; check requester and assignee names. | Names are visible. | |
| VI-02 | General | Open a ticket with comments. | Comment author names are visible. | |
| VI-03 | General | Open the assignee list on a ticket. | Support staff are listed. | |
| VI-04 | General | Open User Management. | Access denied. | |
| VI-05 | Support | Open User Management. | Access denied. | |
| VI-06 | Admin | Open User Management. | Page loads, all profiles listed. | |

### 4b. Assets (changed in `728c85e`)

| ID | Role | Step | Expected | Result |
| --- | --- | --- | --- |
| AS-01 | General | Open Assets. | Only the header toggle **My assets** is shown. No **All assets** button. | |
| AS-02 | General | Look at the status filter. | No **All assets** row. Each status row shows counts for their own assets only. | |
| AS-03 | General | Click a status, then click it again. | The filter clears to all of their own assets. | |
| AS-04 | General | Open `/assets?scope=all` directly. | Still shows only their own assets. The URL is ignored. | |
| AS-05 | General | Open `/assets?assignedTo=<another user id>`. | Still shows only their own assets. | |
| AS-06 | General | Search for an asset name that belongs to someone else. | Not listed. Only assets assigned to them appear. | |
| AS-07 | Support | Open Assets. | Both **My assets** and **All assets** are shown. All assets are listed. | |
| AS-08 | Admin | Open Assets. | Both controls shown. All assets listed. | |
| AS-09 | Admin, Support | Open an asset's history and maintenance log. | Visible. | |
| AS-10 | General | Open an asset that is not assigned to them, by ID in the URL. | Not visible. | |
| AS-11 | General | Open an asset assigned to them; check history and maintenance log. | Visible, consistent with the asset. | |

### 4c. Tickets

| ID | Role | Step | Expected | Result |
| --- | --- | --- | --- | --- |
| TK-01 | General | Tickets page, "All tickets". | Organization-wide list, read view. | |
| TK-02 | General | Open another person's ticket. | Read-only. No Ticket Management controls. | |
| TK-03 | Support | Open a ticket; change assignee. | Saved. Only approved synthetic tickets are used (write: needs approval). | |
| TK-04 | Support | Dashboard "Open tickets" card. | Matches the organization-wide open count. Opens Tickets with `scope=all`. | |
| TK-05 | Admin | Change status, priority, type, assignee on a `[ITSMART TEST]` ticket. | Saved. Write: needs approval. | |
| TK-06 | Admin | "My tickets" grouping. | Assigned to me, Submitted by me. | |

---

## Part 5. Core workflows (live, synthetic records only)

Each write below needs approval, and uses records titled `[ITSMART TEST]`. Record the ID of every test record in a private list. Do not delete any record without a separate approval.

| ID | Role | Step | Expected | Result |
| --- | --- | --- | --- | --- |
| WF-01 | General | Create a ticket (write). | Appears under "My tickets" with status Open. Number is assigned. | |
| WF-02 | Support | Create a ticket (write). | Appears under "My tickets" as submitted by me. | |
| WF-03 | Support | Set Type on a test ticket (write). | Saved. | |
| WF-04 | Admin | Close a test ticket that has an assignee (write). | Assignee is kept. | |
| WF-05 | Any | Add a comment to a test ticket (write). | Comment appears with author name. | |
| WF-06 | Admin | Create an asset (write). | Created once. Retrying the same form does not create a duplicate. | |
| WF-07 | Admin | Assign an asset to a test user (write). | Holder shown. Visible to the holder. | |
| WF-08 | Admin, Support | Add a maintenance record to a test asset (write). | Recorded in the log. | |
| WF-09 | Any | Calendar: open with today selected; "Next 7 days". | Overdue items shown first, marked Overdue. | |
| WF-10 | Any | Reports: each report downloads (Excel and PDF). | File opens and matches the screen. Depreciation values match the same five-year estimate. | |
| WF-11 | Any | Print a ticket and an asset QR label. | Renders correctly. Special characters in titles are escaped. | |
| WF-12 | Any | Notifications: check the bell after WF-01 and WF-05. | Notifications appear for the right people only. | |

---

## Part 6. Layout, brand and accessibility

| ID | Step | Expected | Result |
| --- | --- | --- | --- |
| UI-01 | Header logo, light mode. | Logo and wordmark are readable. | |
| UI-02 | Header logo, dark mode. | Logo is visible with its white halo. | |
| UI-03 | Login brand panel (desktop and mobile). | Logo visible. | |
| UI-04 | Header wordmark spacing: gap between the logo and the text is 12px; the eyebrow and "ITSMART" sit close together. | Matches the approved preview. | |
| UI-05 | Mobile, 390px width, each page for general user. | No horizontal scrolling. | |
| UI-06 | Keyboard only: login, one dialog, one table. | Focus is visible. Dialogs can be closed with Escape. | |
| UI-07 | Labels and buttons: screen reader names on password visibility buttons. | Named. | |

---

## Part 7. Background jobs and data (read-only)

These checks use read-only queries. Do not change any job.

| ID | Step | Expected | Result |
| --- | --- | --- | --- |
| BG-01 | List `cron.job` (six jobs). | Schedules match `docs/pilot-data-wipe-plan.md` section 5. All active. | |
| BG-02 | Check the latest run of each job in `cron.job_run_details`. | No repeated failures. | |
| BG-03 | Record counts for every table in section 1 of the wipe plan. | Recorded with the time. These are the "before" counts. | |
| BG-04 | Confirm `public.entity_change_audit` is enabled, with its triggers in place. | Yes. Decision: keep audit rows through the wipe. | |
| BG-05 | Confirm scheduled backups are visible (Supabase dashboard, Database, Backups). | Visible. Record the most recent backup time. | |

---

## Part 8. Data-clearing rehearsal (before any production run)

| ID | Step | Expected | Result |
| --- | --- | --- | --- |
| DR-01 | Write the deletion SQL from `docs/pilot-data-wipe-plan.md` section 3 (it is not yet written as SQL). Run it on a disposable local PostgreSQL. | Runs in one transaction. Counts match the expected values. | |
| DR-02 | Check that the retained administrator's rows survive the rehearsal. | Yes. | |
| DR-03 | Check that the audit rows created by the rehearsal are recorded. | Yes. | |
| DR-04 | Rehearse the Auth account deletion one account at a time with the Admin API, on a disposable project. | Each result is checked. Stops on the first unexpected response. | |
| DR-05 | Rehearse re-enabling the four cron jobs. | Schedules unchanged. | |

Do not run the rehearsal against production. Do not run `supabase db reset --linked` against production.

---

## Part 9. Go / no-go for the clearing

Clearing can be proposed only when every item below is true.

| Gate | Requirement | Status |
| --- | --- | --- |
| G1 | Parts 2 and 3 have no unresolved FAIL. | |
| G2 | Part 4 (visibility) has no unresolved FAIL, including AS-01 to AS-08. | |
| G3 | Part 5 has no unresolved FAIL, or the failures are accepted in writing. | |
| G4 | P1 to P9 are closed or accepted in writing. P7 (backup position) is a hard blocker. | |
| G5 | Part 8 rehearsal passed. | |
| G6 | Retained administrator named (P9). | |
| G7 | Counters, extra retained profiles, and the Auth deletion method decided (wipe plan section 7). | |
| G8 | Cron pause and re-enable approved (wipe plan section 5). | |
| G9 | Wipe window and pilot-user notice approved. | |
| G10 | The user gives written approval of the deletion scope. | |

**Sign-off**

- Build tested (commit and deployment): ____________
- Tested by: ____________ Date: ____________
- Go / no-go: ____________
- Approved to proceed to the wipe plan, section 6: ____________ (user)

---

## Stop conditions (any part)

- Any PASS/FAIL result that cannot be explained.
- An unexpected record, account, or change in production.
- A write whose outcome is uncertain.
- A test that would touch an existing business record or a real person's account.
- Production differs from the build in section 0.
