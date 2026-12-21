# ITSMART full manual unit test plan

**Status:** plan, not executed. Approved for use only after the owner signs off (section 17). This plan does not approve any production write. Each write batch needs its own written approval (section 1.3).

**Replaces:** the manual parts of `docs/manual-test-guide-interns.md` (Parts 3 to 14). The offline checks in `docs/intern-test-guide.md` are not part of this plan.

**Purpose:** test every function of the ITSMART web app, one unit (page, form, button, rule) at a time, by hand, as the three roles. The results feed the go/no-go in `docs/pilot-pre-clearing-test-plan.md`.

---

## 0. Rules for the tester

### 0.1 Manual only

Allowed:
- Opening the site in a browser, signing in, signing out.
- Clicking, typing, choosing from lists, uploading nothing.
- Typing a page address (for example `/admin/users`) into the address bar to check access.
- Downloading a report and opening the file on your computer.
- Taking a screenshot for your own notes, with personal data blurred.

Not allowed:
- Any script, program, command line, or automation tool.
- SQL, database consoles, or any API tool (for example Postman, curl, or the Supabase or Vercel dashboards).
- Browser developer tools: no editing requests, no reading tokens or cookies, no changing page code.
- Copying or saving session tokens, cookies, passwords or temporary passwords.

If you think a test needs one of the blocked tools, mark it **B** and ask the owner.

### 0.2 Accounts

| Role | Account | Name shown in the top-right corner |
| --- | --- | --- |
| Administrator | `admintest@gmail.com` | Record it when you first sign in |
| Support staff | `supporttest@gmail.com` | Record it when you first sign in |
| General user | `usertest@gmail.com` | Record it when you first sign in |

- Use only these three accounts. Never use `theneilcruz@gmail.com`, the retained administrator, or any real person's account.
- Passwords come from the owner in person or through the agreed secure channel. Never write a password in this plan, a tester sheet, a screenshot or a chat message.
- Keep one private window per role. Do not sign in to two roles in the same window.

### 0.3 Target and build

- **Site:** the production address the owner gives you (currently `https://itsmart-dost02.vercel.app`). Confirm it with the owner before the first test.
- **Build:** record the commit and deployment the owner tells you (currently commit `728c85e`, deployment `dpl_ESjARtiVHygSbHRvkcaPKDykWwZG`). If the build changes during testing, stop and tell the owner.

### 0.4 Writes and records

- A test marked **W** creates or changes data. Run it only in an approved batch (section 1.3).
- Every record you create must be named with the prefix `[ITSMART TEST]` and contain made-up text only.
- Never edit, comment on, assign, close or delete an existing business record. If a test needs one, open it and look, only.
- Never delete anything. Cleanup is a separate decision for the owner.
- Write down the ID or number of every record you create on your tester sheet (section 17.2).

### 0.5 Recording results

| Code | Meaning |
| --- | --- |
| **P** | Pass. Every part of the Expected column is true. |
| **F** | Fail. Something in Expected is not true. Record what you saw. |
| **B** | Blocked. You could not run the test. Record why. |
| **N/A** | Not applicable for this role or data. Record why. |

Each **F** and **B** needs a defect entry (section 17.3).

### 0.6 Priority

| Priority | Meaning |
| --- | --- |
| **C** | Critical. Must pass before the pilot data clearing. |
| **H** | High. Must pass before the pilot starts. |
| **N** | Normal. Run in full, but a fail does not block go-live on its own. |

### 0.7 Stop conditions

Stop, do not retry, and tell the owner at once if:
- a test account cannot sign in, or a password is lost,
- a write gives an unclear result (a timeout, an error after saving, or a record that looks duplicated),
- a record appears that you did not create,
- a role can see or change something section 4 says it cannot (a **blocker**),
- you see personal data you were not meant to see,
- the site differs from the build in 0.3.

---

## 1. Test data and approvals

### 1.1 Standard synthetic values

| Item | Value to use |
| --- | --- |
| Ticket summary | `[ITSMART TEST] <short phrase>`, for example `[ITSMART TEST] Printer offline 01` |
| Ticket description | `Synthetic test text for manual testing. No action needed.` |
| Asset name | `[ITSMART TEST] Laptop 01` (use 02, 03 for more) |
| Asset model | `TEST MODEL` |
| Serial number | `TEST-SN-0001` (use 0002, 0003 for more) |
| Location | `TEST ROOM` |
| Purchase value | `1000.00` |
| Purchase date | Any past date |
| Comment | `[ITSMART TEST] comment 01` |
| New test user name | `[ITSMART TEST] Intern User 01` |
| New test user email | A test address the owner controls (the owner gives it to you) |
| Remarks (where required) | `[ITSMART TEST] remarks 01` |

### 1.2 Record log

Keep one row per record you create:

| Record type | Name or summary | ID or number | Created by (role) | Batch |
| --- | --- | --- | --- | --- |
| | | | | |

Record the ID or number from the page, not from the address bar.

### 1.3 Write batches (each needs written approval)

| Batch | Writes included | Roles | Approved by owner (name, date) |
| --- | --- | --- | --- |
| W1 | Password changes on dedicated accounts: `usertest` (AU-12, CP-08), and `admintest` (CP-09) only if the owner asks | General, Administrator | |
| W2 | Create, reset, role change, activate and deactivate of one `[ITSMART TEST]` user (section 12) | Administrator | |
| W3 | Create test assets and assign them (sections 7.2, 7.4) | Administrator, Support | |
| W4 | Maintenance log, PM schedule, correction, return to service, retire on test assets (sections 7.5 to 7.8) | Administrator, Support | |
| W5 | Create test tickets (section 8.2) | General, Support, Administrator | |
| W6 | Status, assignment, priority, type changes on test tickets (sections 8.4 to 8.6) | Support, Administrator | |
| W7 | Comments and ratings on test tickets (sections 8.7, 8.8) | All | |
| W8 | Own profile name edit (section 6.3) | All | |

Reports, the audit log, notifications and the calendar are read-only. They need no write batch.

**Each batch is approved separately.** Do not start a batch before its approval line is filled in.

### 1.4 Timing

- **Lockout tests (AU-06, AU-07)** lock `usertest` for a few minutes. Run them only at the end of the day, after W1, and tell the owner first, so no one else needs that account.
- **Password tests** change `usertest`'s password. Record the owner's agreement that the new password is set, not the password itself.
- **Run order:** sections 2, 3, 4, 5, 6, then 7 to 13, then 14 to 16. Writes come last in each section, after the read-only checks.

---

## 2. Environment check (before any test)

| ID | Pri | Steps | Expected | Result |
| --- | --- | --- | --- | --- |
| ENV-01 | C | Open the production address in a private window. | Login page loads. No error page. | |
| ENV-02 | C | Record the build commit and deployment you were given (0.3). | Written on the tester sheet. | |
| ENV-03 | H | Open the site on your phone or a narrow window (about 390 px). | Login page fits the screen. | |
| ENV-04 | N | Open the site in a second browser (for example Edge and Chrome). | Login page loads the same way. | |

---

## 3. Authentication, sign-in and sign-out

### 3a. Sign-in and sign-out

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AU-01 | C | Admin | Sign in with `admintest` and its password. | Dashboard opens. No redirect loop. | |
| AU-02 | C | Support | Sign in with `supporttest` and its password. | Dashboard opens. | |
| AU-03 | C | General | Sign in with `usertest` and its password. | Dashboard opens. | |
| AU-04 | C | All | Click the sign-out control. | Back on the login page. | |
| AU-05 | C | All | After signing out, type `/dashboard` in the address bar. | Login page shows. Dashboard does not. | |
| AU-06 | H | General | Sign in with `usertest` and a wrong password once. | Error message. You stay on the login page. The password is not shown. | |
| AU-07 | H | General | Enter a wrong password 5 times in a row (end of day, see 1.4). | Message: too many attempts, wait a few minutes. After the wait, the correct password works. | |
| AU-08 | H | All | Leave the email field empty and click sign in. | Message asks for an email. No sign-in attempt is made. | |
| AU-09 | H | All | Enter an email that is not a test account (for example `nobody@example.com`) with any password. | Generic error. The page does not say whether the account exists. | |
| AU-10 | H | All | Click the password visibility button. | Password shows and hides. The button has a name a screen reader can read. | |
| AU-11 | N | All | Sign in, sign out, then press the browser Back button. | Dashboard does not reappear without signing in. | |
| AU-12 | C | General **W1** | Use **Change password** to set a new password that meets the rules (section 6.2). Sign out, sign in with the new password. | Change accepted. New password works. Old password is refused. | |
| AU-13 | H | All | Open `/register` in the address bar. | Redirects to the login page. There is no public sign-up. | |
| AU-14 | N | Admin | Sign in on two private windows with `admintest` at the same time. Sign out in one. | Record what the other window does. Expected: no data mixes between windows. | |

### 3b. Forced password change

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| FP-01 | C | General **W2** | After an administrator resets `usertest`'s password (section 12, USR-09), sign in with the temporary password. | Forced to the change-password page before the dashboard. | |
| FP-02 | C | General | On the forced page, try to open `/tickets` in the address bar. | Still forced to change the password. | |
| FP-03 | C | General | Complete the change (section 6.2). | Normal dashboard opens. | |

---

## 4. Access control by page

Type each address in the address bar while signed in as each role. Use "Opens" when the page should load for that role.

| ID | Pri | Address | Admin | Support | General | Result |
| --- | --- | --- | --- | --- | --- | --- |
| AC-01 | C | `/dashboard` | Opens | Opens | Opens | |
| AC-02 | C | `/assets` | Opens | Opens | Opens (own assets only, section 7.1) | |
| AC-03 | C | `/tickets` | Opens | Opens | Opens | |
| AC-04 | C | `/calendar` | Opens | Opens | Opens | |
| AC-05 | C | `/reports` | Opens | Opens | Opens (Tickets report only) | |
| AC-06 | H | `/profile` | Opens | Opens | Opens | |
| AC-07 | H | `/change-password` | Opens | Opens | Opens | |
| AC-08 | C | `/admin/users` | Opens | Denied | Denied | |
| AC-09 | C | `/admin/audit` | Opens | Denied | Denied | |
| AC-10 | H | `/does-not-exist` | Not-found page | Not-found page | Not-found page | |
| AC-11 | H | `/` | Goes to dashboard | Goes to dashboard | Goes to dashboard | |
| AC-12 | C | Signed out, then `/dashboard` | Goes to login | Goes to login | Goes to login | |

"Denied" means the page does not show its content. Record what appears (for example a blank page, a message, or a redirect).

---

## 5. Dashboard

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| DSH-01 | C | Admin | Read every card on the dashboard. | Cards: Total assets, Active assets, Inactive assets, Assets assigned to me, All tickets, Open tickets, In progress, Resolved, Closed. Numbers are whole and not negative. | |
| DSH-02 | C | Support | Read every card. | Cards: My tickets, Open tickets, In progress, Resolved, Closed, My assets. | |
| DSH-03 | C | General | Read every card. | Cards: My tickets, Open, In progress, Resolved, Closed, My assets. | |
| DSH-04 | H | Support | Click **Open tickets**. | Tickets page opens with the organization-wide open list. | |
| DSH-05 | H | General | Click **My tickets**. | Only tickets you submitted. | |
| DSH-06 | H | General | Click **My assets**. Compare the count with section 7.1. | The same number of assets. | |
| DSH-07 | H | Admin | Click **Total assets**. | Assets page opens with all assets. | |
| DSH-08 | N | All | Resize to about 390 px. | Cards stack. No sideways scrolling. | |

---

## 6. Profile and password

### 6a. Profile

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| PRO-01 | H | All | Open **Profile**. | Shows your full name, email, role and last password change date. | |
| PRO-02 | H | All | Read the role shown on the profile. | Matches the role in section 2 for that account. | |
| PRO-03 | H | All **W8** | Change your full name to `[ITSMART TEST] <your role> name` and save. | Saved. The new name appears in the top-right corner after refresh. | |
| PRO-04 | N | All **W8** | Put your original name back. | Saved. | |
| PRO-05 | H | All | Clear the full name and save. | Error. Not saved. | |

### 6b. Change password

Rules shown on the page: at least 8 characters, with an uppercase letter, a number and a special character.

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| CP-01 | C | All | Submit the change form with all fields empty. | Errors for each empty field. Nothing changes. | |
| CP-02 | C | All | Enter a wrong current password, valid new passwords. | Error. Nothing changes. | |
| CP-03 | H | All | New password `short1!` (too short). | Rejected with a message. | |
| CP-04 | H | All | New password without an uppercase letter. | Rejected. | |
| CP-05 | H | All | New password without a number. | Rejected. | |
| CP-06 | H | All | New password without a special character. | Rejected. | |
| CP-07 | H | All | Confirmation that does not match the new password. | Message: passwords do not match. Nothing changes. | |
| CP-08 | C | General **W1** | Valid change (as AU-12). | Accepted. | |
| CP-09 | H | Admin **W2** | Change your own password (`admintest`) to a new one and sign in with it. | Accepted. You can sign in with the new password. Owner records the agreed change, not the password. | |
| CP-10 | N | All | Use the password visibility buttons on each field. | Each shows and hides its own field. | |

Passwords of `admintest` and `supporttest` are changed only if the owner asks. Restore the owner's agreed password afterwards.

---

## 7. Assets

### 7.1 Assets list, filters and visibility

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-01 | C | Admin | Open **Assets**. | Toggles **My assets** and **All assets**. Status list with **All assets** row. The list shows all assets. | |
| AST-02 | C | Support | Open **Assets**. | Toggles **My assets** and **All assets**. The list shows all assets. | |
| AST-03 | C | General | Open **Assets**. | Only the **My assets** toggle. No **All assets** toggle. No **All assets** status row. Only assets assigned to you. | |
| AST-04 | C | General | Type `/assets?scope=all` in the address bar. | Still only your assets. | |
| AST-05 | C | General | Type `/assets?assignedTo=` and another user's ID. | Still only your assets. | |
| AST-06 | C | General | Search for the name of an asset that is assigned to someone else. | Not listed. | |
| AST-07 | C | General | Search for the name of an asset assigned to you. | Listed. | |
| AST-08 | H | Admin, Support | Click **My assets**, then **All assets**. | List changes. Counts match. | |
| AST-09 | H | Admin, Support | Click each status row (active, inactive, maintenance, retired), then click the selected row again. | List filters, then clears back to all. | |
| AST-10 | H | All | Use the Category filter (laptop, desktop, monitor, phone, tablet, printer, server, networking, peripheral, other). | Only assets in that category listed. | |
| AST-11 | H | All | Search by a model name, a serial number and a location, one at a time. | Matching assets listed. | |
| AST-12 | N | All | Search for text that matches nothing. | Empty-state message. No error. | |
| AST-13 | N | All | Press `/` (not inside a text box). | Search box gets focus. | |
| AST-14 | N | Admin | Press `N` (not inside a text box). | New-asset form opens. | |
| AST-15 | N | General | Press `N`. | Nothing happens. | |

### 7.2 Create asset (W3, Administrator only)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-16 | C | Admin **W3** | Click **Add new asset**. Fill in the synthetic values (1.1). Category laptop, status active. Save. | Asset created once. It appears in the list. Note its ID. | |
| AST-17 | H | Admin **W3** | Save with the asset name empty. | Error on the name. Nothing created. | |
| AST-18 | H | Admin **W3** | Save with a purchase value of `-5`, then `abc`. | Rejected or blocked. Nothing created. | |
| AST-19 | H | Admin **W3** | Set next PM date earlier than last PM date. | Error: next PM must be after last PM. | |
| AST-20 | H | Admin **W3** | Turn off PM required and save. | Created. No PM date needed. | |
| AST-21 | C | Admin **W3** | Click save twice quickly. | Only one asset created. | |
| AST-22 | H | Support | Look for an add-asset control. | None shown. | |
| AST-23 | H | General | Look for an add-asset control. | None shown. | |

### 7.3 Asset detail (view)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-24 | C | Admin, Support | Open any asset from the list. | Name, model, serial number, category, status, location, purchase date, purchase value, notes, holder, last updated and created. | |
| AST-25 | C | General | Open an asset assigned to you. | Detail page opens. | |
| AST-26 | C | General | Type `/assets/<ID>` for an asset assigned to someone else. | Not shown. Error or not-found page. | |
| AST-27 | H | Admin | Open an asset from the list, then use **Edit** (or the edit control). Look but do not save. | Form opens with current values. Cancel closes it. | |
| AST-28 | N | All | Use the asset's history section (if shown). | Changes listed in date order. | |

### 7.4 Assignment (W3, Administrator and Support)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-29 | C | Admin **W3** | On `[ITSMART TEST] Laptop 01`, assign it to `usertest` (**Reassign to** or **Assign**). | Holder shows `usertest`. | |
| AST-30 | C | General | Open **My assets**. | `[ITSMART TEST] Laptop 01` is listed. | |
| AST-31 | H | Support **W3** | Reassign `[ITSMART TEST] Laptop 02` to `supporttest`. | Holder shows `supporttest`. | |
| AST-32 | H | Admin **W3** | Remove the holder (unassign). | Shows "Currently Unassigned". | |
| AST-33 | C | Admin **W3** | Set `[ITSMART TEST] Laptop 01` to status maintenance. Then try to assign it to another user. | Assignment is locked. A message says it is locked while retired or in maintenance. | |
| AST-34 | H | General | Open a test asset assigned to you. Look for assignment controls. | None shown. | |

### 7.5 Maintenance log (W4, Administrator and Support)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-35 | C | Support **W4** | On `[ITSMART TEST] Laptop 01`, add a maintenance record: type Preventive maintenance, work description `[ITSMART TEST] inspection 01`. Save. | Record added once. Performed by shows your name. | |
| AST-36 | H | Admin **W4** | Add a Corrective / repair record with the same kind of description. | Added. | |
| AST-37 | H | Support **W4** | Save a maintenance record with an empty description. | Error. Nothing added. | |
| AST-38 | H | Admin, Support | Open the maintenance tab. | Records listed in date order. | |
| AST-39 | H | Admin, Support | If the maintenance tab shows a read error, use **Retry**. | Records load, or the error shows again with the same action. | |
| AST-40 | H | General | Open a test asset assigned to you. Look for the maintenance tab. | You can read the maintenance history. No add controls. | |
| AST-41 | N | General | Open a test asset not assigned to you by typing its address. | Not shown (see AST-26). | |

### 7.6 Preventive maintenance schedule (W4, Administrator and Support)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-42 | H | Support **W4** | Open **Preventive maintenance schedule** on a test asset. Set last PM and next PM dates, with next after last. Save schedule. | Saved. Dates shown. | |
| AST-43 | H | Support **W4** | Set next PM before last PM. Save. | Error. Not saved. | |
| AST-44 | H | Admin, Support | Set a next PM date that is already past. | Shown as **Overdue**. | |
| AST-45 | N | Support | Open the calendar (section 9). | The overdue PM appears, marked **Overdue** (see CAL-04). | |

### 7.7 Correct details (W4, Administrator only)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-46 | H | Admin **W4** | On a maintenance record you made, click **Correct details**. Choose a performer. Enter a reason `[ITSMART TEST] reason 01`. Click **Save correction**. | Record updated. The correction is kept in history. | |
| AST-47 | H | Admin **W4** | Click **Correct details** and then save with the reason empty. | Error. Not saved. | |
| AST-48 | H | Support | Look for **Correct details**. | Not shown. | |

### 7.8 Return to service and retire (W4)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AST-49 | C | Support **W4** | On `[ITSMART TEST] Laptop 01` in maintenance, click **Return to service**. | Status becomes active. Assignment is possible again. | |
| AST-50 | C | Admin **W4** | Click **Retire**. Enter retirement remarks `[ITSMART TEST] retire 01`. Confirm. | Status shows Retired. Asset still listed under the retired status. | |
| AST-51 | H | Admin **W4** | On a retired asset, try to assign it to a user. | Assignment is locked. | |
| AST-52 | H | Support | Look for the **Retire** control. | Not shown. | |
| AST-53 | H | General | Look for the **Retire** control on your own assigned asset. | Not shown. | |

Do not retire or delete any asset that is not a `[ITSMART TEST]` record.

---

## 8. Tickets

### 8.1 Ticket lists and visibility

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| TKT-01 | C | All | Open **Tickets**. | Tabs or toggles: **All tickets** and **My tickets**. | |
| TKT-02 | C | General | Open **All tickets**. | Organization-wide list. You can read it. | |
| TKT-03 | C | General | Open a ticket submitted by someone else from the list. | Opens read-only. No status, priority, type or assignee controls. | |
| TKT-04 | C | General | Open **My tickets**. | Only tickets you submitted. | |
| TKT-05 | C | Support, Admin | Open **My tickets**. | Groups: **Assigned to me** and **Submitted by me**. | |
| TKT-06 | H | Admin | Open **Tickets**. Use the assignee filter. | Only tickets for the chosen assignee, or unassigned. | |
| TKT-07 | H | Support, Admin | Filter by each status (open, in progress, on hold, resolved, closed). | Only tickets with that status. | |
| TKT-08 | H | Support, Admin | Filter by each priority (low, medium, high, critical). | Only tickets with that priority. | |
| TKT-09 | H | All | Search for a word in a ticket summary. | Matching tickets listed. | |
| TKT-10 | H | All | Search for a word that matches nothing. | Empty-state message. No error. | |
| TKT-11 | H | All | Open a ticket submitted by someone else. Check the requester and assignee names. | Names are visible to all roles (decision 2026-11-24). | |
| TKT-12 | N | All | Use **Reset to page 1** (if it appears) after moving to page 2. | Back on page 1. | |

### 8.2 Create ticket (W5, all roles)

Click **Create support ticket** (or **Create ticket** if the list is empty).

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| TKT-13 | C | General **W5** | Summary `[ITSMART TEST] Printer offline 01`, description (1.1), priority medium, type Hardware Issue. Submit. | Ticket created with a number. Appears in **My tickets** with status Open. Note the number. | |
| TKT-14 | C | Support **W5** | Summary `[ITSMART TEST] Account access 01`, type Account Access, priority low. Submit. | Created. Appears in **My tickets** as submitted by you. | |
| TKT-15 | C | Admin **W5** | Summary `[ITSMART TEST] Critical outage 01`, priority critical, type Network Issue. Submit. | Created with critical priority. | |
| TKT-16 | H | All **W5** | Submit with the summary empty. | Error on the summary. Nothing created. | |
| TKT-17 | H | All **W5** | Submit with the description empty. | Error (if description is required). Record what happens. | |
| TKT-18 | H | All **W5** | Pick each type (Hardware Issue, Software Issue, Network Issue, Account Access, Other) on one ticket each. | Each saved with the chosen type. | |
| TKT-19 | H | All **W5** | Pick each priority (low, medium, high, critical). | Each saved. | |
| TKT-20 | H | General **W5** | Set a related asset (optional) to `[ITSMART TEST] Laptop 01`, which is assigned to `usertest`. Submit. | Created with the related asset shown. | |
| TKT-21 | H | General **W5** | Try to set a related asset that is assigned to someone else. | Not offered in the list, or refused. Record what you see. | |
| TKT-22 | C | All **W5** | Click submit twice quickly. | Only one ticket created. | |
| TKT-23 | N | All **W5** | Cancel the form halfway. | No ticket created. | |

### 8.3 Ticket detail (view)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| TKT-24 | C | All | Open `[ITSMART TEST] Printer offline 01`. | Shows number, summary, description, type, priority, status, requester, assignee, created time and last update. | |
| TKT-25 | H | All | Use **Copy ticket number**. | "Copied" confirmation. | |
| TKT-26 | H | All | Use **Print ticket** (print preview). Cancel the print. | Print view is clean and complete. Special characters are shown as typed. | |
| TKT-27 | H | Support, Admin | On a ticket with no assignee, look at the assignee field. | Shows **Unassigned**, and **Awaiting assignment** when that status applies. | |
| TKT-28 | H | Support, Admin | On a resolved ticket, look for the auto-close note. | Shows **Auto-close scheduled**. | |
| TKT-29 | H | Support, Admin | On a closed ticket, look at the closing note. | Says whether it was resolved first or closed directly. | |
| TKT-30 | H | All | On a ticket with a related asset, use **View Asset Details**. | Opens that asset. General user sees it only if it is assigned to them. | |
| TKT-31 | N | General | Open a ticket submitted by someone else and look for **Print ticket**. | Available to read. No edit controls. | |

### 8.4 Status workflow (W6 for support and admin; W5 for general user)

The rules below are the owner's decisions of 2026-10-28 (section 16). Where the current build differs, the test records **F** and cites the section 16 item.

**Allowed changes by role (owner rule and build behaviour):**

| From | To | Administrator | Support staff | General user (own ticket) |
| --- | --- | --- | --- | --- |
| Open | In progress | Yes | Yes | No |
| Open | Closed | Yes | Yes | No |
| In progress | Open | Yes | Yes | No |
| In progress | On hold | Yes | Yes | No |
| In progress | Resolved | Yes | Yes | No |
| On hold | In progress | Yes | Yes | No |
| On hold | Open | Yes | No | No |
| Resolved | In progress (re-open) | Yes | Yes | Yes, own ticket; assignee kept (16.1, 16.5) |
| Resolved | Closed | Yes | Yes | Yes, own ticket (16.1) |
| Closed | (any) | No | No | No |

**Owner decisions (2026-10-28):** only a resolved ticket can be re-opened. A closed ticket cannot be re-opened by anyone. A general user may move their own resolved ticket to In progress (re-open) or to Closed, and no other status. Re-opening and closing keep the assignee, for every role.

Remarks are required for changes to On hold, Resolved and Closed.

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| WF-01 | C | Support **W6** | On `[ITSMART TEST] Printer offline 01` (open), click status In progress. | Status changed. Toast confirms. | |
| WF-02 | C | Support **W6** | Change it to On hold. Leave the remarks empty. | Remarks required. Not changed. | |
| WF-03 | C | Support **W6** | Change to On hold with remarks `[ITSMART TEST] remarks 01`. | Status On hold. | |
| WF-04 | C | Support **W6** | From On hold, open the status list. | Open is not offered. Only In progress is listed (16.3). | |
| WF-05 | C | Support **W6** | From On hold, change to In progress. | Changed. | |
| WF-06 | C | Support **W6** | Change to Resolved with remarks. | Resolved. Auto-close note shown. | |
| WF-07 | C | Support **W6** | From Resolved, change to Closed with remarks. | Closed. | |
| WF-08 | C | Admin **W6** | On `[ITSMART TEST] Critical outage 01`, change In progress to Open. | Changed. Assignee cleared if the ticket goes to Open. | |
| WF-09 | C | Admin **W6** | From Open, change to Closed with remarks. | Closed. | |
| WF-10 | H | Admin **W6** | On a closed test ticket, look at the status options. | No status change is offered. Closed tickets cannot be re-opened (16.2). | |
| WF-11 | C | General **W5** | On your own **resolved** test ticket, open the status list. | In progress and Closed are offered. No other status. | |
| WF-12 | C | General | On your own **closed** test ticket, look for a re-open control. | None. Closed tickets cannot be re-opened (16.2). Read-only. | |
| WF-13 | C | General **W5** | Note the assignee name on your resolved test ticket from WF-11. Re-open it to In progress. | Status In progress. The same assignee name is still shown. Shows as in progress in **My tickets**. | |
| WF-13A | C | General **W5** | On a second resolved test ticket of yours, change status to Closed, with remarks `[ITSMART TEST] close 01`. | Closed. Assignee name kept on the closed ticket (16.1). | |
| WF-13B | C | Admin, Support **W6** | Note the assignee on a resolved test ticket that has one. Re-open it to In progress. | In progress. The assignee is unchanged (16.5). | |
| WF-13C | H | Admin, Support **W6** | Resolve a test ticket that has no assignee, then re-open it to In progress. | In progress. Still unassigned (16.5). | |
| WF-14 | C | General | On another person's ticket, look for any status control. | None. Read-only. | |
| WF-15 | H | Admin, Support **W6** | Open a test ticket in two private windows (one as admin, one as support). Change status in window 1. In window 2 (not refreshed), change the status differently. | Window 2 shows an error or a refresh prompt. Nothing is overwritten silently. | |
| WF-16 | H | Admin, Support | After WF-15, use **Retry ticket refresh** (if shown). | Current status shows in both windows. | |

### 8.5 Assignment (W6, Support and Admin)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| ASG-01 | C | Support **W6** | On an open test ticket, assign it to `supporttest` (yourself). | Assignee shows `supporttest`. Status changes to In progress. | |
| ASG-02 | C | Support **W6** | On a ticket assigned to another staff member, reassign it to a different staff member. | Assignee changed. | |
| ASG-03 | H | Support **W6** | On an open ticket not assigned to you, use the take or assign-to-me option (if shown). | Assigned to you. | |
| ASG-04 | C | Admin **W6** | Assign an open test ticket to `supporttest`. | Assigned. Status In progress. | |
| ASG-05 | C | Admin **W6** | Remove the assignee from an In progress test ticket. | Assignee removed. Status changes to Open. | |
| ASG-06 | H | Support, Admin | Open the assignee list. | Lists support staff and administrators only. Use the suggested assignee (star), if shown. | |
| ASG-07 | H | General | Look for an assignee control on any ticket. | None. | |
| ASG-08 | H | Admin **W6** | Assign a ticket to `[ITSMART TEST] Intern User 01` (after W2 creates it). | Not offered. Only support staff and administrators can be assigned. | |
| ASG-09 | N | Support | Look at the assignee list on a ticket. | Other support staff names are visible (decision 2026-11-24). | |

### 8.6 Priority and type (W6)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| PT-01 | C | Admin **W6** | Change priority of a test ticket from medium to high. | Saved. | |
| PT-02 | H | Support | Look for the priority control. | Not shown (administrator only). | |
| PT-03 | H | General | Look for the priority control on your own ticket. | Not shown. | |
| PT-04 | H | Support **W6** | Change the type of a test ticket to Network Issue. | Saved. | |
| PT-05 | H | Admin **W6** | Change the type to Other. | Saved. | |
| PT-06 | H | General | Look for the type control on your own ticket. | Not shown. | |

### 8.7 Comments and replies (W7)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| CMT-01 | C | General **W7** | Add a reply `[ITSMART TEST] comment 01` to your own test ticket. | Reply shown with your name and time. | |
| CMT-02 | C | Support **W7** | Add a reply to the same ticket. | Shown with support's name. | |
| CMT-03 | C | Admin **W7** | Add a reply to the same ticket. | Shown with the administrator's name. | |
| CMT-04 | H | General | Read comments on another person's ticket. | Visible, with author names. | |
| CMT-05 | H | General | Read comments on another person's ticket and look for a reply box. | Record what you see. Expected: reply box only if the owner allows it on other tickets. | |
| CMT-06 | H | All **W7** | Submit an empty reply. | Not submitted. | |
| CMT-07 | H | All **W7** | Type `<b>bold</b>` in a reply. | Shown as plain text. Not bold. | |
| CMT-08 | N | All **W7** | Type a very long reply (several paragraphs). | Shown in full. Page still usable. | |
| CMT-09 | H | All | Look at comment order. | Oldest first, or newest first, consistently. | |

### 8.8 Satisfaction rating (W7, requester)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| RAT-01 | C | General **W7** | On your own **resolved** test ticket, open **Rate this Resolution**. Choose a rating and a comment `[ITSMART TEST] rating 01`. Click **Submit Rating**. | Rating saved. Shows as Rated. | |
| RAT-02 | H | General | Try to rate a ticket you did not submit. | Not offered. | |
| RAT-03 | H | General | On your own ticket that is not resolved, look for the rating control. | Not shown. | |
| RAT-04 | H | Support, Admin | Look for the rating control on any ticket. | Not shown to staff. Staff see the rating in reports (section 11). | |
| RAT-05 | N | General **W7** | Submit a rating with no score. | Error or not submitted. | |

### 8.9 Ticket page layout

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| TKT-32 | H | All | Open a ticket on a phone-width window. | Details and comments are readable. No sideways scrolling. | |
| TKT-33 | N | All | Use the keyboard only to move through a ticket's controls. | Focus is visible. | |

---

## 9. Calendar

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| CAL-01 | C | All | Open **Calendar**. | Today is selected. | |
| CAL-02 | C | All | Click **Next 7 days**. | Overdue deadlines first, each marked **Overdue**. | |
| CAL-03 | H | All | Use the previous and next month buttons. | Month changes. Items move with the dates. | |
| CAL-04 | C | Admin, Support | Find an asset maintenance date that has passed (AST-44). | Shown, and marked **Overdue** (decision 2026-11-24, owner answer). | |
| CAL-05 | H | Admin, Support | Click a date that has items. | Items for that day listed. | |
| CAL-06 | H | Admin, Support | Click a date with no items. | "No events on this day". | |
| CAL-07 | H | General | Look at the calendar. | Only items for your own tickets and assets. | |
| CAL-08 | H | General | Find overdue maintenance on an asset assigned to you. | Shown, and marked **Overdue**. | |
| CAL-09 | N | General | Find overdue maintenance on an asset not assigned to you. | Not shown. | |
| CAL-10 | N | All | Hover over or tap an SLA deadline item. | Its title or label shows the deadline type. | |

---

## 10. Notifications

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| NTF-01 | H | All | Click the bell in the header. | Notifications list opens. If there are none: "No notifications yet". | |
| NTF-02 | H | General **W5** | After TKT-13 is created, sign in as support (in another window) and check the bell. | Notification appears for the right person (requester or assigned staff). Record what you see. | |
| NTF-03 | H | All | Open a notification. | Goes to the related ticket or asset. | |
| NTF-04 | C | General | Look at all your notifications. | Each concerns a ticket or asset you are involved in. Any other one is **F**. | |
| NTF-05 | N | All | Delete or dismiss one notification (if the control exists). | Removed from the list. Nothing else changes. | |

---

## 11. Reports

Expected report list by role (from the app's report definitions):

| Report | Administrator | Support | General |
| --- | --- | --- | --- |
| Inventory | Yes | Yes | No |
| History | Yes | No | No |
| Unassigned | Yes | No | No |
| Depreciation | Yes | No | No |
| Tickets | Yes | Yes | Yes |
| Performance | Yes | Yes | No |
| Satisfaction | Yes | Yes | No |
| User activity | Yes | No | No |

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| RPT-01 | C | Admin | Open **Reports**. | All eight reports listed as above. | |
| RPT-02 | C | Support | Open **Reports**. | Four reports: Inventory, Tickets, Performance, Satisfaction. | |
| RPT-03 | C | General | Open **Reports**. | One report: Tickets. | |
| RPT-04 | H | All | Choose each date preset (Last 7 days, Last 30 days, This month). | Dates change. The report refreshes. | |
| RPT-05 | H | Admin | Open **Inventory**. Compare the list with section 7.1. | Same assets. | |
| RPT-06 | H | Admin | Download Inventory as Excel (or the format offered). Open the file. | Opens. Rows match the screen. | |
| RPT-07 | H | Admin | Open **History**. | Assignment and field changes listed. | |
| RPT-08 | H | Admin | Open **Unassigned**. | Only assets with no holder. | |
| RPT-09 | H | Admin | Open **Depreciation**. | Five-year straight-line estimate. Cost of zero shows N/A. Future purchase stays at cost. These are estimates, not accounting figures. | |
| RPT-10 | H | Admin | Download Depreciation as PDF and Excel. | Both open. Figures match each other and the screen. | |
| RPT-11 | H | Admin, Support | Open **Tickets** report. Filter by status and priority. Download. | Only matching tickets. File opens. | |
| RPT-12 | H | Support, Admin | Open **Performance**. | Each ticket shows Met or Breached against its SLA target. | |
| RPT-13 | H | Support, Admin | Open **Satisfaction**. | Average score and comments. | |
| RPT-14 | H | Admin | Open **User activity**. | Users with role, status, assets and ticket activity. | |
| RPT-15 | C | General | Open **Tickets** report and download. | Only tickets you can see. | |
| RPT-16 | H | General | Type the address of the Inventory report in the address bar (if you know it). | Denied or not shown. | |
| RPT-17 | N | Support | Type the address of User activity in the address bar. | Denied or not shown. | |

---

## 12. User management (Administrator only)

Run the W2 batch only with approval. Use one `[ITSMART TEST] Intern User 01` account for all of USR-04 to USR-09.

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| USR-01 | C | Admin | Open **Users** (`/admin/users`). | All profiles listed with role and status. | |
| USR-02 | C | Support | Type `/admin/users` in the address bar. | Denied. | |
| USR-03 | C | General | Type `/admin/users` in the address bar. | Denied. | |
| USR-04 | C | Admin **W2** | Click **Add new user**. Full name `[ITSMART TEST] Intern User 01`, the test address from 1.1, role General user, optional department. Click **Create user**. | One-time temporary password dialog appears once. You can copy it. The user appears in the list. Do not record the password. | |
| USR-05 | H | Admin **W2** | Click **Add new user** and submit with the email empty. | Error. Nothing created. | |
| USR-06 | H | Admin **W2** | Submit with a malformed email (no @). | Error. Nothing created. | |
| USR-07 | H | Admin **W2** | Try to create the same test address twice. | Refused with a message about the existing account. | |
| USR-08 | C | Admin **W2** | Open the new user's detail. Click **Assign role**. Change the role to Support staff, then back to General user. | Role changes each time. Toast confirms. | |
| USR-09 | C | Admin **W2** | Click **Reset password** for the test user. | New one-time temporary dialog appears. The test user is asked to change the password at the next sign-in. | |
| USR-10 | C | Admin **W2** | Click **Deactivate** on the test user. | Status changes to inactive. | |
| USR-11 | C | Admin **W2** | Try to sign in as the test user (in a private window, with the temporary password). | Sign-in refused. | |
| USR-12 | C | Admin **W2** | Click **Activate** on the test user. Sign in as the test user with the new temporary password. | Sign-in accepted. Forced password change follows (FP-01). | |
| USR-13 | C | Admin | Try to reset your own password from the Users page. | Refused. Your own password is changed only through **Change password** (CP-09). | |
| USR-14 | C | Admin | Try to change your own role or deactivate your own account from the Users page. | Refused or not offered. Record what you see. | |
| USR-15 | H | Admin | Read the user list's **Joined** and **Last login** values. | Shown. Dates make sense. | |
| USR-16 | H | Admin **W2** | After the test is done, set the test user back to General user and deactivate it. | Owner is told. The owner decides cleanup. | |

Deleting users is not part of this plan. There is no delete step.

---

## 13. Audit log (Administrator only)

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| AUD-01 | C | Admin | Open **Audit log** (`/admin/audit`). | Recent administrator actions, newest first. | |
| AUD-02 | H | Admin | Look for the entries from your tests (for example user created, role changed, password reset). | They appear with the time and the target. | |
| AUD-03 | H | Admin | Click **Previous** and **Older**. | Pages change. No duplicates on each page. | |
| AUD-04 | H | Admin | Click **Refresh latest**. | List refreshes. | |
| AUD-05 | H | Support | Type `/admin/audit` in the address bar. | Denied. | |
| AUD-06 | H | General | Type `/admin/audit` in the address bar. | Denied. | |
| AUD-07 | N | Admin | Check that the audit page does not show any password. | No password shown. | |

---

## 14. Layout, brand and accessibility

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| UI-01 | H | All | Look at the logo and "ITSMART" in the header (light mode). | Both clearly visible. The gap between the logo and the text is small and even. | |
| UI-02 | H | All | Switch to dark mode (moon icon). | Logo still visible, with a white outline. | |
| UI-03 | H | All | Sign out. Look at the login page on desktop and on a phone. | Logo visible on the dark panel. | |
| UI-04 | H | All | Open each main page at about 390 px wide. | No sideways scrolling. Buttons and tables usable. | |
| UI-05 | H | All | Use only the keyboard (Tab, Enter, Escape) on the login page, one dialog and one table. | Focus visible. Escape closes dialogs. | |
| UI-06 | H | All | Zoom the browser to 200%. | Text readable. Nothing cut off. | |
| UI-07 | N | All | Print a ticket and an asset label. | Clean print view. No menu bars. | |
| UI-08 | N | All | Read the header navigation on each role. | Only menu items the role may use (section 4). | |
| UI-09 | N | All | Look for text that is hard to read (very light grey on white). | Record any found as **F** (cosmetic). | |

---

## 15. Errors, empty states and recovery

| ID | Pri | Role | Steps | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| ERR-01 | H | All | Open a ticket or asset by a made-up ID in the address bar (for example `/tickets/00000000-0000-0000-0000-000000000000`). | Not-found or error page. No crash. A way back to the dashboard. | |
| ERR-02 | H | All | Open the not-found page (any unknown address). | Not-found page with a way back. | |
| ERR-03 | H | All | Where a list shows **Retry** or **Try again**, use it once. | List loads, or the same message appears with the same action. | |
| ERR-04 | N | All | Turn off the network for about 30 seconds (Wi-Fi off), then back on. Try to open a page. | Clear message while offline. Page loads after reconnecting. Do not submit a form while offline. | |
| ERR-05 | H | All | Empty-state messages: an empty filter, an empty ticket list, an asset with no history. | Each shows a clear message, not a blank area. | |

---

## 16. Owner decisions and build check

The owner decided the items below on 2026-10-28. Each was checked against the current source and the live database (read-only) on 2026-10-28. If a test fails against one of these decisions, record **F** with the note "16.x". Such a failure is a defect.

### 16.1 General user on a resolved ticket (decided)

- **Decision:** a general user may move their own **resolved** ticket to **In progress** (re-open) or to **Closed**. No other status change. Re-opening and closing keep the assignee.
- **Build:** matches. The status list offers In progress and Closed on a resolved ticket for a general user. The database guard (`guard_ticket_update`) allows the same two moves and blocks any change to the assignee.

### 16.2 Closed tickets (decided)

- **Decision:** a closed ticket cannot be re-opened by anyone (administrator, support staff or general user).
- **Build:** matches. No status change is offered on a closed ticket.

### 16.3 Support and On hold (decided)

- **Decision:** only administrators can move **On hold** to **Open**. Support staff cannot.
- **Build:** matches.

### 16.4 Test expectations

- Sections 8.4 and 8.5 follow the decisions above. No build change was found necessary for them.
- The intern guide (`docs/manual-test-guide-interns.md`) is updated to match: TM-08 and TM-11 check the assignee after re-open, TM-12 checks that a closed ticket has no re-open option, and TM-13 covers a general user closing their own resolved ticket.

### 16.5 Assignee on re-open and close (decided)

- **Decision:** re-opening and closing keep the existing assignee, for every role. Re-opening by an administrator or support staff member follows the same rule.
- **Build:** matches. The status change does not send an assignee, and the database function keeps the current assignee unless one is sent. The database does not record who resolved a ticket, so none is needed.
- **Ticket resolved with no assignee:** it stays unassigned after re-open (owner decision, 2026-10-28).

---

## 17. Tester sheet, defect log and sign-off

### 17.1 Run header

- Tester name: ____________________
- Date and time started: ____________________
- Build (commit and deployment): ____________________
- Site address: ____________________
- Write batch approvals in use (W1 to W8): ____________________
- Accounts used: `admintest`, `supporttest`, `usertest` (tick): [ ] [ ] [ ]

### 17.2 Result sheet

Copy one row per test ID.

| Test ID | Pri | Role | Result (P/F/B/N/A) | Build | Notes (no passwords, no personal data) |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

### 17.3 Defect log

One line per **F** or **B**:

`ID | role | build | steps taken | expected | what happened | severity | section 16 note if any`

Severity:
- **Blocker:** a role can see or change something section 4 says it cannot; data is changed or lost; a test account cannot sign in; a page is blank or crashes; a write result is unclear.
- **Major:** a main function does not work, and there is no workaround.
- **Minor:** a wrong label, a slow page, or a wrong message, with a workaround.
- **Cosmetic:** spacing, colour, or text style.

### 17.4 Records created (for the owner)

List every `[ITSMART TEST]` record from the record log (1.2): type, name, ID or number, batch. The owner decides cleanup later. Testers do not delete anything.

### 17.5 Exit criteria

The plan is complete when:
- every test has a result (P, F, B or N/A) with a reason for B and N/A;
- no critical (C) test is F or B. Any failure against a section 16 decision is a defect and must be fixed or accepted by the owner;
- there are no open blockers;
- no major defect remains without the owner's accepted workaround;
- the record log is complete and sent to the owner.

### 17.6 Sign-off

- Plan approved by owner: ____________________ Date: ____________
- Test run completed by: ____________________ Date: ____________
- Summary: total tests ____ ; P ____ ; F ____ ; B ____ ; N/A ____
- Recommendation: [ ] ready for pilot data clearing review  [ ] not ready (reasons in defect log)

Clearing is not approved by this sign-off. It needs the separate approvals in `docs/pilot-pre-clearing-test-plan.md` (section 9) and `docs/pilot-data-wipe-plan.md` (section 7).
