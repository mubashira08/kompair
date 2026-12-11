# Errors Log

## Task 1
- **File:** `C:\Users\mubas\OneDrive\kompair\frontend\package.json`
- **Line Number:** N/A (CLI command execution)
- **Error:** `npm error could not determine executable to run` when attempting to run `npx tailwindcss init -p`.
- **Cause:** We were using Tailwind CSS v4, which no longer requires a `tailwind.config.js` or `postcss.config.js` and therefore lacks the init script in the same way, opting instead for `@tailwindcss/vite`.
- **Fix:** Used `@tailwindcss/vite` plugin in `vite.config.ts` and `@import "tailwindcss"` in `index.css`.

## Task 2
- **File:** N/A (Terminal execution)
- **Line Number:** N/A
- **Error:** `Security Warning: Script Execution Risk Invoke-WebRequest parses the content of the web page.`
- **Cause:** In PowerShell, `curl` is an alias for `Invoke-WebRequest`, which displays a security warning about parsing web content unless explicitly bypassed.
- **Fix:** Provide the user with the `-UseBasicParsing` flag or use `Invoke-RestMethod` instead.

## Task 5
- **File:** `C:\Users\mubas\OneDrive\kompair\package.json`
- **Line Number:** N/A (Terminal execution)
- **Error:** `npm error code ENOENT ... open 'C:\Users\mubas\OneDrive\kompair\package.json'`
- **Cause:** You ran `npm run dev` in the root `kompair` directory, but the project is split into separate `frontend` and `backend` folders, so there is no `package.json` at the root.
- **Fix:** Run `cd backend` before running `npm run dev` (and open a second terminal to run `cd frontend && npm run dev` for the frontend).

## Task 6
- **File:** `C:\Users\mubas\OneDrive\kompair\frontend\src\pages\MainPage.tsx`
- **Line Number:** 45
- **Error:** `[PARSE_ERROR] Expected corresponding JSX closing tag for 'div'.`
- **Cause:** I opened a new `<div>` to group the toggle elements next to the ScoreBadge, but forgot to add the corresponding `</div>` before the closing `</header>` tag.
- **Fix:** Added the missing `</div>` to properly close the parent layout element.

## Task 7
- **File:** `backend/.env`
- **Line Number:** 1
- **Error:** `getaddrinfo ENOTFOUND db.icarknlantszwfhpqxlf.supabase.co`
- **Cause:** The Supabase database hostname does not resolve in DNS because the project is either paused on Supabase (free tier auto-pause) or the project ref is invalid.
- **Fix:** Unpause the project in the Supabase dashboard or provide the active Supabase connection string.

- **File:** `backend/src/services/email.service.ts`
- **Line Number:** 4
- **Error:** `Error: Missing API key. Pass it to the constructor new Resend("re_123")`
- **Cause:** `new Resend(env.RESEND_API_KEY)` throws synchronously when initialized with an empty string during server startup.
- **Fix:** Initialized `resend` conditionally with `env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;`.

## Task 8
- **File:** `frontend/src/components/NotificationsList.tsx`
- **Line Number:** 2
- **Error:** `Failed to resolve import "../services/api"`
- **Cause:** The `services/api.ts` client was referenced in NotificationsList but never created during the initial scaffold.
- **Fix:** Created `frontend/src/services/api.ts` with centralized base URL, Bearer JWT injection, and unified error handling.

## Task 9
- **File:** `backend/.env`
- **Line Number:** 1
- **Error:** `getaddrinfo ENOTFOUND db.icarknlantszwfhpqxlf.supabase.co`
- **Cause:** The direct Supabase DB host only exposes IPv6 (AAAA) records, failing resolution on IPv4 network environments.
- **Fix:** Updated `SUPABASE_URL` to the IPv4-compatible Supabase session pooler: `postgresql://postgres.icarknlantszwfhpqxlf:<password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres`.

