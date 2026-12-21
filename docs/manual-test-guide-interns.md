# ITSMART manual test guide (for interns)

**Purpose:** step-by-step manual testing of every function of ITSMART, run as the three roles: administrator, support staff and general user.

**Status:** draft for review. It needs the owner's sign-off before interns start (see Part 0.4). It does not approve any production write, any data change, or any clearing of pilot data.

---

## Part 0. Read this first

### 0.1 Rules

1. **Use only the three dedicated test accounts:** `admintest@gmail.com` (administrator), `supporttest@gmail.com` (support staff), `usertest@gmail.com` (general user). Never use `theneilcruz@gmail.com`, the retained administrator, or any real person's account.
2. **Read before you write.** Most tests only look. A test marked **W** creates or changes data. Do not run a **W** test until the owner has approved that batch in writing.
3. **Use only test records.** Any ticket, asset or user you create must have a title or name starting `[ITSMART TEST]`, and contain made-up text only. Never use real names, real serial numbers or real business details.
4. **Do not change existing business records.** If a test needs an existing ticket or asset, open it and look. Do not edit it, comment on it or assign it.
5. **Do not delete anything.** Deletion is not part of this guide.
6. **Passwords are never written down in this guide, a test note, a screenshot or a chat message.** The owner gives you the passwords in person or through the agreed secure channel. Keep your browser's saved-password prompt off.
7. **Stop and report** if something unexpected happens. See Part 6.

### 0.2 What you need

- A desktop browser (Chrome or Edge), with a private window for each role. Use a separate private window for each role so one session does not replace another.
- A phone or a narrow browser window (about 390 px wide) for the mobile checks.
- The tester sheet (Part 7), saved in the shared folder the owner gives you.
- The build you are testing: the owner tells you the commit and deployment (for example, commit `728c85e`). Write it on the tester sheet.
- The target URL the owner gives you. Confirm it is the ITSMART production site for project `DOST02-ITSMART`. If you are not sure, stop.

### 0.3 How to record results

For every test ID, record one of:

- **P**: pass. Everything in the "Expected" column is true.
- **F**: fail. Something in "Expected" is not true. Record what you saw.
- **B**: blocked. You could not run the test. Record why (for example, "button missing", "account locked").
- **N/A**: not applicable for this role or data. Record why.

For each **F** or **B**, write: test ID, role, build, the steps you took, what you saw, and a screenshot **without personal data** (blur any names that are not `[ITSMART TEST]`).

### 0.4 Owner sign-off (required before you start)

The existing `docs/intern-test-guide.md` says signed-in tests are not for interns. This guide is the exception for the manual signed-in round. It is valid only after the owner has:

- [ ] confirmed the target project and build,
- [ ] given the three accounts to the tester,
- [ ] approved the **W** batch (Part 5, and the list of test records you may create),
- [ ] named the person who answers questions during testing.

Owner: ____________________ Date approved: ____________

---

## Part 1. Setup (about 20 minutes)

| Step | Action | Expected |
| --- | --- | --- |
| S-01 | Open the target URL in a private window. | Login page loads. |
| S-02 | Record the build (commit and deployment) from the owner on your tester sheet. | Written down. |
| S-03 | Open a second private window and a third one. Keep all three windows side by side. | Three windows. |
| S-04 | Sign in to window 1 as `admintest`, window 2 as `supporttest`, window 3 as `usertest`. | Each window opens its own dashboard. |
| S-05 | In each window, note the name shown in the top-right corner. | Admin, support and user names are distinct. |

**Note:** if a window signs out unexpectedly, sign in again. Report it if it happens more than once.

---

## Part 2. Role reference (what each role should see)

Use this table as the expected result for the tests in Parts 3 to 9. If a screen differs, record it as **F**.

| Area | Administrator | Support staff | General user |
| --- | --- | --- | --- |
| Dashboard cards | Total assets, Active assets, Inactive assets, Assets assigned to me, All tickets, Open tickets, In progress, Resolved, Closed | My tickets, Open tickets, In progress, Resolved, Closed, My assets | My tickets, Open, In progress, Resolved, Closed, My assets |
| Assets list | All assets, with **My assets** and **All assets** toggle | All assets, with **My assets** and **All assets** toggle | **My assets only.** No **All assets** toggle, no **All assets** status row |
| Create asset | Yes | No button | No button |
| Asset history and maintenance | Yes | Yes | Yes, only for assets assigned to them |
| Tickets list | All tickets, My tickets | All tickets, My tickets | All tickets (read-only view), My tickets |
| Ticket management (status, priority, type, assignee) | Yes | Yes (status, type, assignee) | Read-only on others' tickets. On **own** resolved tickets, may re-open (to In progress) or close. No other status change. |
| Users page (`/admin/users`) | Yes | Denied | Denied |
| Audit log (`/admin/audit`) | Yes | Denied | Denied |
| Reports | Inventory, History, Unassigned, Depreciation, Tickets, Performance, Satisfaction, User activity | Inventory, Tickets, Performance, Satisfaction | Tickets |
| Profiles and names | All profiles visible | All profiles visible | All profiles visible |

**Ticket status rule (confirmed by the owner):** only administrators and support staff change ticket status. Only a resolved ticket can be re-opened, and no ticket can be re-opened once closed. Re-opening keeps the assignee, for every role. A general user may move their own resolved ticket to In progress (re-open) or to Closed, and can set no other status.

**Own account rule (confirmed by the owner):** an administrator can change only their own password. They cannot change their own role or status.

**Visibility rule (decision 2026-11-24):** general users and support staff see all profiles, including names on tickets, comments and the support-staff list. Administrators and support staff see all assets. General users see only the assets assigned to them. Everyone can view all tickets. Administrators have full access.

---

## Part 3. Sign-in, password and account

Roles: all. Mostly read-only. Items marked **W** change a password or create a user.

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| AU-01 | All | Sign in with the correct password. | Dashboard opens. No redirect loop. |
| AU-02 | All | Sign in with a wrong password once. | An error message, and you stay on the login page. The password is not shown. |
| AU-03 | General (usertest) | Enter the wrong password 5 times in a row. | A message says there were too many attempts and to wait. Wait the stated time, then sign in again. (Owner: this locks only that account for a short time.) |
| AU-04 | All | Open `/register` in the address bar. | Redirects to the login page. There is no public sign-up. |
| AU-05 | All | Click sign out. Then open `/dashboard` in the address bar. | Back on the login page. The dashboard is not shown. |
| AU-06 | All | Sign in, open the password-visibility button on the password field. | The password shows and hides. The button has a label for screen readers. |
| AU-07 | All | Open **Profile** (`/profile`). Check your name, email and role. | Shown correctly. Name and role match the account. |
| AU-08 | All | Open **Change password** (`/change-password`). Leave all fields empty and submit. | Errors shown for the empty fields. Nothing changes. |
| AU-09 | All | Enter a new password that is too short or does not match the confirmation. | Error shown. Nothing changes. |
| AU-10 | General (usertest) **W** | Change the password to a new one, then sign out and sign in with the new password. Use the password the owner agrees to. | Change accepted. The new password works. Record the owner's agreement, not the password. |
| AU-11 | Admin **W** | Use User Management to reset `usertest`'s password. Record that a one-time temporary password appeared. Do not record the password. | A one-time dialog appears. It can be copied. The reset user is asked to change the password at next sign-in. |
| AU-12 | General (usertest) | After AU-11, sign in with the temporary password. | Forced to change the password before the normal dashboard. |

Restore `usertest` to a known password after AU-10 to AU-12 (the owner does this).

---

## Part 4. Dashboard

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| DB-01 | Admin | Open the dashboard. Read every card. | Cards match Part 2 for administrators. Numbers are whole numbers, never blank or negative. |
| DB-02 | Support | Open the dashboard. | Cards match Part 2 for support staff. |
| DB-03 | Support | Click the **Open tickets** card. | Opens Tickets showing the whole organization's open tickets (scope = all). |
| DB-04 | General | Open the dashboard. | Cards match Part 2 for general users. |
| DB-05 | General | Click **My tickets**, then **My assets**. | Each opens the matching list with your own items. |
| DB-06 | General | Compare **My assets** count with the Assets page. | The same number of assets. |
| DB-07 | All | Resize the window to 390 px wide. | No sideways scrolling. Cards stay readable. |

---

## Part 5. Assets

### 5a. Assets list and visibility

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| AS-01 | General | Open **Assets**. | Only the **My assets** toggle. No **All assets** toggle. |
| AS-02 | General | Look at the status filter list. | No **All assets** row. Counts are for your assets only. |
| AS-03 | General | Click a status (for example, **Active**), then click it again. | The filter clears back to all of your own assets. |
| AS-04 | General | Type `/assets?scope=all` in the address bar. | Still shows only your own assets. |
| AS-05 | General | Type `/assets?assignedTo=` followed by another user's ID. | Still shows only your own assets. |
| AS-06 | General | Search for the name of an asset you know is assigned to someone else. | Not listed. |
| AS-07 | General | Search for the name of an asset assigned to you. | Listed. |
| AS-08 | Support | Open **Assets**. | Both **My assets** and **All assets** toggles. **All assets** lists every asset. |
| AS-09 | Admin | Open **Assets**. | Both toggles, and the **All assets** status row. |
| AS-10 | Admin, Support | Click a status row, then **All assets**. | Counts match the list. |
| AS-11 | Admin, Support | Use search for a term that matches a category, location and serial number. | Matching assets listed. |
| AS-12 | All | Use the **Category** filter (laptop, desktop, monitor, and so on). | Only assets in that category listed. |
| AS-13 | All | Press `/` on the keyboard (not in a text box). | The search box is focused. |
| AS-14 | Admin | Press `N` on the keyboard (not in a text box). | The new-asset form opens. |
| AS-15 | General | Press `N`. | Nothing happens. |

### 5b. Asset detail, history and maintenance

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| AD-01 | Admin, Support | Open any asset from the list. | Detail page: name, model, serial, category, status, location, purchase date, and holder. |
| AD-02 | General | Open an asset assigned to you. | Detail page opens. |
| AD-03 | General | Type the address of an asset assigned to someone else (`/assets/<id>`). | Not shown. An error or "not found" page appears. |
| AD-04 | All | Open the history tab (if shown). | Assignments and field changes listed, in date order. |
| AD-05 | Admin, Support | Open the maintenance tab. | Maintenance records listed. |
| AD-06 | Admin, Support | Open the maintenance tab on an asset with a read error (if one occurs). | An error and a **Retry** button are shown. Not a blank list. |
| AD-07 | Admin | Open **Correct details** (if shown). Read the form. | The form opens and shows the current values. Do not save (W). |
| AD-08 | Admin, Support | Open **View Asset Details** from a ticket (see Part 6). | Opens the same asset. |

### 5c. Asset create and change (W)

Only with owner approval. Use names starting `[ITSMART TEST]`.

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| AW-01 | Admin **W** | Create an asset named `[ITSMART TEST] Laptop 01`. Category laptop, status active, a made-up serial number (for example `TEST-0001`). Save. | The asset is created once and appears in the list. Note its ID. |
| AW-02 | Admin **W** | Click save twice quickly, or retry the same form after an error. | Only one asset is created. A warning explains if a previous request is still pending. |
| AW-03 | Admin **W** | Assign `[ITSMART TEST] Laptop 01` to `usertest`. | The holder shows `usertest`. |
| AW-04 | General | Open the asset list again. | `[ITSMART TEST] Laptop 01` now appears in **My assets**. |
| AW-05 | Admin **W** | Set the status to `maintenance`, then back to `active`. | Each change saved. History shows the change. |
| AW-06 | Admin **W** | Set a preventive-maintenance schedule (**Save schedule**) with a next date after the last date. | Saved. An error appears if the next date is before the last date. |
| AW-07 | Admin or Support **W** | Add a maintenance record (type, work description) to `[ITSMART TEST] Laptop 01`. | The record appears in the maintenance tab with "Performed by" set to you. |
| AW-08 | Admin **W** | Use **Return to service** on an asset in maintenance (if available). | Status changes to active. |
| AW-09 | Admin **W** | Retire `[ITSMART TEST] Laptop 01`. | Status shows Retired. It is still listed with the retired status. |

Do not delete any test asset. The owner handles cleanup later.

---

## Part 6. Tickets

### 6a. Lists and visibility

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TK-01 | All | Open **Tickets**. | Two tabs: **All tickets** and **My tickets**. |
| TK-02 | General | Open **All tickets**. | Organization-wide list. Read-only. |
| TK-03 | General | Open **My tickets**. | Only tickets you submitted. |
| TK-04 | Support, Admin | Open **My tickets**. | Groups: **Assigned to me** and **Submitted by me**. |
| TK-05 | Support, Admin | Filter by status (open, in progress, on hold, resolved, closed). | Only tickets with that status listed. |
| TK-06 | Support, Admin | Filter by priority (low, medium, high, critical). | Only tickets with that priority listed. |
| TK-07 | All | Open a ticket submitted by someone else. | Opens. Shows requester and assignee names (visible to all, per the 2026-11-24 rule). |

### 6b. Ticket detail

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TD-01 | General | Open another person's ticket. | Read-only. No status, priority, type or assignee controls. |
| TD-02 | General | Open a ticket you submitted. | Summary, description, type, priority and status shown. |
| TD-03 | General | Look at the **User Satisfaction** section on a resolved ticket you submitted. | Rating control shown (if the ticket is resolved). |
| TD-04 | Support, Admin | Open any ticket. | Status, priority, type and assignee controls shown. |
| TD-05 | Support, Admin | Open a resolved ticket. | An auto-close note appears ("Auto-close scheduled"). |
| TD-06 | Support, Admin | Open a closed ticket. | The note says whether it was resolved first or closed directly. |
| TD-07 | Support, Admin | Open a ticket with no assignee. | Shows **Unassigned** (and **Awaiting assignment** if that is the status). |
| TD-08 | All | Use **View Asset Details** on a ticket that has an asset. | Opens the asset in the correct visibility (general user sees it only if assigned to them). |

### 6c. Create ticket (W)

Only with owner approval. Every title must start `[ITSMART TEST]`.

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TW-01 | General **W** | Click **Create support ticket**. Summary `[ITSMART TEST] Printer not working`, description (made-up text), priority medium, type Hardware Issue. Save. | Ticket created with a number. It appears under **My tickets** with status Open. Note the number. |
| TW-02 | General **W** | Submit with the summary empty. | Error shown. No ticket created. |
| TW-03 | Support **W** | Create `[ITSMART TEST] Account access request` with type Account Access. | Created. Appears under **My tickets** as submitted by you. |
| TW-04 | General **W** | Click save twice quickly. | Only one ticket is created. |
| TW-05 | Admin **W** | Create a ticket with priority critical. | Created with critical priority. |

### 6d. Ticket management (W)

Only on `[ITSMART TEST]` tickets, and only with owner approval.

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TM-01 | Support **W** | On `[ITSMART TEST] Printer not working`, change status to in progress. | Saved. Status shown. |
| TM-02 | Support **W** | Change the type to Network Issue. | Saved. |
| TM-03 | Support **W** | Assign it to a support staff member. Use the suggested assignee (★) if shown. | Saved. The assignee name shown. |
| TM-04 | Admin **W** | Change priority to high. | Saved. |
| TM-05 | Admin **W** | Set status to on hold, then back to in progress. | Each change saved. |
| TM-06 | Support **W** | Set status to resolved. | Saved. Auto-close note appears. |
| TM-07 | Admin **W** | Close a ticket that still has an assignee. | Assignee is kept on the closed ticket. |
| TM-08 | Support **W** | Reopen a resolved `[ITSMART TEST]` ticket by changing status to in progress. Note the assignee name first. | Saved. The assignee is unchanged. |
| TM-09 | General **W** | On your own **open** or **in progress** ticket, try to set the status to in progress, on hold, resolved or closed. | No status change is accepted. Record any status change that succeeds, as **F**. |
| TM-10 | Admin, Support **W** | Two windows, same ticket: change status in window 1, then change it differently in window 2 without reloading. | Window 2 shows an error or a refresh prompt, not a silent overwrite. Use **Retry ticket refresh** if shown. |
| TM-11 | General **W** | On your own **resolved** `[ITSMART TEST]` ticket, note the assignee name, then re-open it (status In progress). | Status is In progress. The same assignee is still shown. Shows in **My tickets** as in progress. |
| TM-12 | General | On your own **closed** `[ITSMART TEST]` ticket, look for a re-open option. | No re-open option. Closed tickets cannot be re-opened. Read-only. |
| TM-13 | General **W** | On your own **resolved** `[ITSMART TEST]` ticket (a different one from TM-11), change status to Closed, with remarks. | Closed. The assignee name is kept on the closed ticket. |

### 6e. Comments and replies (W)

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TC-01 | General **W** | Add a reply to your `[ITSMART TEST]` ticket. | Reply shown with your name and the time. |
| TC-02 | Support **W** | Add a reply to the same ticket. | Reply shown with support's name. |
| TC-03 | General | On another person's ticket, look at the comments. | Comments visible. Author names visible. |
| TC-04 | Any **W** | Type an empty reply and submit. | Not submitted. |
| TC-05 | Any **W** | Type `<b>bold</b>` in a reply. | Shown as plain text, not bold. |

### 6f. Satisfaction and print

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| TS-01 | General **W** | On a resolved `[ITSMART TEST]` ticket you submitted, give a rating and a comment. | Rating saved. |
| TP-01 | Any | Print a ticket (print view). | Print view opens. Text is complete and special characters are shown correctly. |

---

## Part 7. Calendar

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| CA-01 | All | Open **Calendar**. | Today is selected. |
| CA-02 | All | Click **Next 7 days**. | Overdue deadlines are listed first, each marked **Overdue**. |
| CA-03 | All | Click a date with an item. | The items for that date appear. |
| CA-04 | Admin, Support | Look for asset maintenance due dates that have passed. | Shown, and marked **Overdue**. |
| CA-06 | General | Look for overdue maintenance on an asset assigned to you. | Shown and marked **Overdue**. Overdue maintenance on other people's assets is not shown. |
| CA-05 | General | Look at the calendar. | Only items for your tickets and assets, per Part 2. Record anything else. |

---

## Part 8. Reports

Each report must match the role table in Part 2. For each downloadable report, record the file name and whether it opens.

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| RP-01 | Admin | Open **Reports**. | All eight reports shown: Inventory, History, Unassigned, Depreciation, Tickets, Performance, Satisfaction, User activity. |
| RP-02 | Support | Open **Reports**. | Four reports: Inventory, Tickets, Performance, Satisfaction. No History, Unassigned, Depreciation or User activity. |
| RP-03 | General | Open **Reports**. | One report: Tickets. |
| RP-04 | Any | Choose a date range preset (Last 7 days, Last 30 days, This month). | Dates update. The report updates. |
| RP-05 | Admin | Open **Depreciation**. | Five-year straight-line estimate. A cost of zero shows N/A for the percentage. A future purchase stays at cost. These are estimates, not accounting figures. |
| RP-06 | Admin, Support | Open **Inventory** and download Excel. | File downloads and opens. Rows match the list on screen. |
| RP-07 | Admin | Download Depreciation as Excel and as PDF. | Both match each other and the screen. |
| RP-08 | Support | Open **Performance**. | Each ticket shows Met or Breached against the SLA target. |
| RP-09 | Support | Open **Satisfaction**. | Average score and comments shown. |
| RP-10 | Admin | Open **User activity**. | Users with role, status, assets and ticket activity. |
| RP-11 | General | Open **Tickets** report and download. | Only tickets you can see. |
| RP-12 | General | Look at the Reports page. Ask the owner for the address of an administrator-only report and try it. | Not shown, or denied. Record what happens. |

---

## Part 9. Users and administration (administrator only)

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| UM-01 | Admin | Open **Users** (`/admin/users`). | All profiles listed, with role and status. |
| UM-02 | Support | Open `/admin/users` in the address bar. | Denied. Not shown. |
| UM-03 | General | Open `/admin/users` in the address bar. | Denied. Not shown. |
| UM-04 | Admin **W** | **Add new user** with a `[ITSMART TEST]` name and a test address controlled by the owner. Role: general user. | A one-time temporary password dialog appears once and can be copied. The user appears in the list. Do not record the password. |
| UM-05 | Admin **W** | Reset the password for the `[ITSMART TEST]` user. | New one-time dialog appears. |
| UM-06 | Admin **W** | Change the role of the `[ITSMART TEST]` user. | Toast says "Role updated". The list shows the new role. Change it back. |
| UM-07 | Admin | On your own row in User Management, try to change your own role or status, and try to reset your own password from that page. | Not allowed. Your own password is changed only through **Change password** (see AU-08 to AU-10). Record any change that succeeds, as **F**. |
| UM-08 | Admin | Open **Audit log** (`/admin/audit`). | Recent administrator actions listed, newest first. Previous and Older buttons work. |
| UM-09 | Admin | Click **Refresh latest**. | List refreshes. |
| UM-10 | Support, General | Open `/admin/audit` in the address bar. | Denied. |

---

## Part 10. Notifications

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| NT-01 | Any | Click the bell icon. | Notifications list opens. |
| NT-02 | General **W** | After TW-01, check the bell as support. | The support member assigned, or the requester, gets a notification. |
| NT-03 | Any | Open a notification. | Goes to the related ticket or asset. |
| NT-04 | General | Look at the notifications. | Every notification is about something you are involved in. Record any that are not, as **F**. |

---

## Part 11. Access denials (direct address bar)

Open each address in the address bar while signed in as each role. Use the expected column.

| ID | Address | Admin | Support | General |
| --- | --- | --- | --- | --- |
| AC-01 | `/dashboard` | Opens | Opens | Opens |
| AC-02 | `/assets` | Opens | Opens | Opens (own assets only) |
| AC-03 | `/tickets` | Opens | Opens | Opens |
| AC-04 | `/calendar` | Opens | Opens | Opens |
| AC-05 | `/reports` | Opens | Opens | Opens (Tickets only) |
| AC-06 | `/profile` | Opens | Opens | Opens |
| AC-07 | `/change-password` | Opens | Opens | Opens |
| AC-08 | `/admin/users` | Opens | Denied | Denied |
| AC-09 | `/admin/audit` | Opens | Denied | Denied |
| AC-10 | `/does-not-exist` | Not-found page | Not-found page | Not-found page |
| AC-11 | `/` (home) | Goes to dashboard | Goes to dashboard | Goes to dashboard |
| AC-12 | Signed out, `/dashboard` | Redirects to login | Redirects to login | Redirects to login |

---

## Part 12. Layout, brand and accessibility

| ID | Role | Steps | Expected |
| --- | --- | --- | --- |
| UI-01 | Any | Look at the top-left logo in the header, light mode. | Logo and "ITSMART" wordmark clearly visible. The gap between the logo and the text is small and even. |
| UI-02 | Any | Switch to dark mode (the moon icon in the header). | The logo is still visible, with a white outline. |
| UI-03 | Any | Sign out. Look at the login page on desktop and on mobile. | Logo visible on the dark panel. |
| UI-04 | Any | Resize to 390 px and open each main page. | No sideways scrolling. Buttons and tables stay usable. |
| UI-05 | Any | Use only the keyboard (Tab, Enter, Escape) on the login page, one dialog and one table. | Focus is visible. Escape closes dialogs. |
| UI-06 | Any | Zoom the browser to 200%. | Text stays readable. Nothing is cut off. |
| UI-07 | Any | Print a ticket and an asset QR label. | Print view is clean. No menu bars. |
| UI-08 | Any | Look for any text that is hard to read (very light grey on white). | Record it if found. |

---

## Part 13. Tester sheet and reporting

Copy this table for each run. One row per test ID.

| Test ID | Role | Result (P/F/B/N/A) | Build | Notes (no passwords, no personal data) |
| --- | --- | --- | --- | --- |
| | | | | |

Header for each run:

- Tester name: ____________
- Date and time: ____________
- Build (commit and deployment): ____________
- Target URL and project: ____________
- Owner approval reference for W tests: ____________

### Defect report

For every F, write one line:

`ID | role | build | what I did | what I expected | what happened | severity (blocker / major / minor / cosmetic)`

**Blocker:** a role can see or change something it should not, data is lost or changed, sign-in fails for a test account, or a page is blank.

**Major:** a main function does not work, but there is a workaround.

**Minor:** a wrong label, a small layout problem, or a slow page.

**Cosmetic:** spacing, colour or text style.

---

## Part 14. Stop conditions

Stop testing, do not retry, and tell the owner straight away if:

- a test account cannot sign in, or a password is lost,
- any record appears that you did not create,
- a write gives an unclear result (for example, a timeout or an error after saving),
- a general user can see or change something that Part 2 says they cannot,
- you see another person's real personal data that you were not meant to see,
- the site differs from the build the owner gave you.

Do not retry an unclear write. Do not delete anything to "fix" a test. Do not share screenshots that show personal data.

---

## Part 15. What this guide does not cover

- The offline unit tests and browser smoke tests (see `docs/intern-test-guide.md`).
- Database-level security tests (see `docs/user-operated-signed-in-test-plan.md` and the pre-clearing plan).
- Pilot data clearing, backups, or any production migration.
- Live Realtime and direct API tests.

These are owned by the reviewer, not run from this guide.
