@AGENTS.md

# Kheun Lift Next.js frontend

Powerlifting leaderboard app. Users log Squat / Bench / Deadlift lifts with a
video link. Lifts are ranked by exercise and weight class, and only `verified`
lifts appear on the leaderboard.

This repo is the **new frontend that will be deployed** (Next.js 16, React 19,
TS, Tailwind 4). It is wired to the Go API; no demo data is left. `AGENTS.md` (imported above) is
written by `next dev` and holds only the Next.js notes; read it before writing
Next code, this version has breaking changes.

Sibling folders under `../` (each its own git repo):

| Folder | Role |
|---|---|
| `../kheun-lift-backend-go` | New backend, will be deployed (Go, Gin, pgx, goose) |
| `../kheun-lift-backend` | Old bootcamp backend (Express, Prisma), **reference only** |
| `../Kheun-Lift-frontend` | Old bootcamp frontend (React, Vite, zustand), **reference only** |

- The main plan is `../kheun-lift-backend-go/PLAN.md` (decisions,
  architecture, backend tasks by Phase 1 to 7). `PLAN.md` here holds frontend
  tasks with the same Phase numbers. Tick tasks as they are done.
- Do not edit the two old repos unless the user asks. Use them to see how
  features worked before.

## Rules

### 1. Require approval before making changes
Before modifying code or adding anything to the project, show the user
the proposed changes, affected files, and reasons.
Wait for explicit approval before creating, editing, deleting, or
renaming files. If the scope changes, request approval again.

Read-only inspection is allowed before approval.

### 2. Require approval for database changes
Never modify database schemas or data without explicit approval.
This includes running migrations, seed scripts, and any commands
that write to the database.

Explain the intended operation and its impact before requesting approval.
Approval for code changes does not imply approval for database changes.

### 3. Tests only for risky logic, with approval
Create test files only when the user approves them as part of the change.
Keep tests small and focused on risky logic: auth, passwords, OTP,
weight class lookup, leaderboard ranking. No tests for simple code.

### 4. Review with Ponytail before making changes
Always use the Ponytail plugin's applicable skills to review relevant
code before proposing changes.

Identify unnecessary code, duplication, and over-engineering.
Propose the smallest change that preserves existing logic and behavior.
Include any proposed cleanup in the approval request; do not remove
code without approval.

If Ponytail is unavailable, inform the user before proceeding.

### 5. Do not run builds automatically
Do not run build commands unless the user explicitly requests a build.
This includes builds for validation, reviews, or completing a task.

### 6. Git is the user's job
Never commit, stage, push or move files with git unless the user asks in
that message. When work is ready, suggest a short commit message and list
its files. If the work should be split, give one message and file list
per commit, in order. The user commits.

### 7. Ask before testing in Chrome
Always ask the user before opening or testing the app in Google Chrome
(claude-in-chrome), every time. Approval for a code change does not
include approval to test it in Chrome.

### 8. Code style
The goal is code a new developer can read quickly. Keep each change small.

- **Comments.** Write a comment only for a "why" the code cannot show, in one
  line. Do not describe what the code does. Ask before adding a new comment.
  Keep: `// Go answers 415 without this header on a JSON body`.
  Cut: `// The /lifts/[id] page and its intercepted modal both use this component.`
- **try/catch.** Catch an error only where you handle it: show a message to
  the user, redirect, or call `notFound()`. Do not wrap code that cannot throw,
  and do not catch only to rethrow.
- **Error handling.** Handle only the statuses you can act on, such as 401 to
  `/login` and `isNotFound(error)` to a 404 page. Rethrow the rest so
  `app/error.tsx` shows them. Do not add a branch for each status.
- **Types.** No `any`. Type data from outside as `unknown` and narrow it.
  Avoid `as`. API types come from zod schemas in `features/*/types.ts`
  (`z.infer`); every fetch passes its schema. A type that is exported or used
  in more than one file goes in `types.ts`; a type used in one file (props,
  a local shape) stays in that file.
- **Folders.** In `features/<name>/`, forms go in `forms/`, every other
  component in `components/`, and plain `.ts` files (helpers, loaders, their
  tests) sit at the feature root next to `api.ts` and `types.ts`. When
  `components/` gets hard to scan, group it by screen, as `features/admin/`
  does with `queue/`, `review/` and `lifters/`. A file name
  ends with its job: `-form`, `-dialog`, `-button`, `-menu`, `-badge`. At the
  repo root, add a folder such as `hooks/` or `utils/` only once it would hold
  two files.
- **Nesting.** Use early returns instead of nested `if`. When JSX nests more
  than about 5 levels, or one component holds several jobs, split out a
  component. Example: `lift-detail.tsx` keeps `EditLiftForm`, `LiftMenu` and
  `ConfirmDialog` out of its own body.
- **Markup.** Give an icon-only button an `aria-label`, and keep
  `focus-visible` styles, `htmlFor`, `alt`, and `sr-only` on hidden inputs.
  Leave out `role`, other `aria-*` attributes, sr-only text, table
  `<caption>` and skip links: screen-reader users are not this app's audience.

## How the apps fit together

- Next runs on port `3002`; the Go API runs on `3001` (port 3000 is taken on
  this machine).
- Auth uses an httpOnly cookie, `kheun_session` (SameSite=Lax). There is no JWT.
- Next calls Go directly, cross-origin, at `NEXT_PUBLIC_API_URL` (no `rewrites`).
  Prod: Next on `app.<domain>`, Go on `api.<domain>` (same site).
- Go allows only one origin, `APP_ORIGIN` (e.g. `http://localhost:3002`);
  any other origin gets 403 on POST/PATCH/DELETE.
- Browser calls use `credentials: "include"`. Server Components forward the
  cookie from `cookies()` as a `Cookie` header. In production, Go sets the cookie
  `Domain` to `.<domain>` so `app.<domain>` also gets it.
- Go endpoints match the old Express API: `/auth`, `/users`, `/exercises`,
  `/lifts`, `/leaderboards`, `/weight-classes`, plus new `/admin`. Every success answer is
  `{message, data}`; `request` returns the parsed `data`.
- Admins (`role: "admin"` in `/users/me`, set by SQL in the Neon console) use
  only `/admin/*` pages; the `(app)` layout redirects them there. Everyone else
  gets a 404 page; Go enforces the real check (403) and the admin pages turn that
  403 into `notFound()`. Only `/admin/profile` calls `requireAdmin()`, because it
  asks Go for nothing that is admin only.
- On the admin lists every filter, sort and search control sits in
  `FilterProvider` and uses `FilterLink` or `FilterOption`: they show the choice
  before the data arrives and keep earlier choices when clicked in quick succession.
- Admin endpoints: `GET /admin/lifts`, `GET /admin/users`, `GET /admin/users/:id`
  and `GET /admin/users/:id/lifts`. Lists take `?page=` (50 per page) and return
  `total` and `pageSize`. `/admin/lifts` also takes `status`, `exerciseId`,
  `search`, `sort`, `gender`, `weightClassId`, `ai` and `retired`;
  `/admin/users` takes `search`, `sort`, `gender`, `weightClassId` (or `none`),
  `liftStatus` and `role`. Without a `sort` Go lists pending lifts oldest first,
  so `getLiftsForAdmin` sends `newest`. On `/admin/lifts`, `status=deleted` lists only
  deleted lifts and every other value, `all` included, leaves them out; `counts` ignores
  the filters and covers every lift that is not deleted. Both return `weightClassCounts`,
  which this app does not use. Class ids are per gender, so changing gender clears the
  class. `PATCH /admin/lifts/:id/status` allows only
  pending → verified, pending → rejected and verified → revoked, and answers 409
  when `currentStatus` is out of date.
- A rejected or revoked lift carries `rejectCategory` and maybe `rejectReason`.
  Both are final: the owner submits a new lift.
- `PATCH /lifts/:id` edits a caption and `DELETE /lifts/:id` deletes a lift.
  The lift detail modal calls both.
