# Kheun Lift Next.js frontend

The app needs the Go API from `../kheun-lift-backend-go` running on port 3001.
Copy `.env.example` to `.env` and set `NEXT_PUBLIC_API_URL=http://localhost:3001`.
Run `npm install` and `npm run dev`, then open http://localhost:3002.
`/` redirects to `/dashboard`.

## Screens

- `/login`.
- `/register` emails a 6-digit OTP. `/register/verify` takes the OTP, a password and the
  User Agreement, then logs the user in.
- `/forgot-password` emails an OTP, and `/reset-password` sets the new password.
- `/dashboard` lets you pick a weight and see the rank it would get in your weight class,
  estimates your one-rep max from any set, and shows your recent lifts. New users see
  the steps to their first verified lift.
- `/leaderboard` ranks verified lifts by exercise, gender and weight class.
  The URL holds the filters.
- `/profile` shows details, records and the lift ledger, with log out and
  delete account buttons. Log out is also in the account menu in the header.
- `/users/[id]` shows another lifter's verified lifts.
- `/admin` is the lift queue: verify, reject or revoke. Admins only.
- `/admin/users` finds lifters, and `/admin/users/[id]` shows one lifter's lifts.
- `/admin/ai-logs` lists every AI video check, with the lifts the AI rejected by itself.
- `/admin/profile` changes the admin's image, logs out or deletes the account.
- Log lift, edit profile, profile image, lift detail and the User Agreement open as modals
  (`ModalButton` in `components/ui/modal.tsx`). They have no URL, so a refresh
  closes them.

## Structure

- `app/` holds routes only. `(app)` is the signed-in group with the shell.
  `(auth)` holds login, sign-up and password reset. `admin/` has its own layout and is for admins only.
- `features/<name>/` holds `forms/`, `components/` for everything else,
  `api.ts` for browser calls, `api-server.ts` for server calls, `types.ts`, and
  plain helper `.ts` files.
- `components/ui/` holds shared building blocks (modal, field, avatar) and
  `components/layout/` holds the app shell and navigation.
- `hooks/` holds custom hooks shared across the app.
- `lib/api.ts` and `lib/api-server.ts` call Go. The server version forwards
  the session cookie.
- `proxy.ts` sends visitors without a `kheun_session` cookie to `/login`.
  The signed-in and admin pages then check the session with Go.

## Design

The design comes from the Home, Log Lift, Profile and Leaderboard screens in
the Kheun Lift Redesign Stitch project, id `12812117071399498758`. Navy surfaces,
muted gold accents, compact cards and bottom navigation follow the mobile
reference, with a wider layout for desktop.

Colors are in `app/globals.css`. Fonts come from `next/font/google` in
`app/layout.tsx`. Noto Sans draws body text, Iceberg draws page titles, and
IBM Plex Sans Thai draws Thai text.

## Checks

- `npm run lint`
- `npx --no-install tsc --noEmit --incremental false`
- `npm test` runs the Vitest unit tests (`*.test.ts`).

Do not run a production build without explicit approval. Rule 5 in `CLAUDE.md` sets this.
