# Set up Clerk for Vertex

## Goal

Connect the existing Vertex web app to the Dashboard-selected Clerk development application `app_3MnDKd7PWkuLbYnJW4N9YFle3Qo`, add working authentication controls to the home navigation, and start the app locally.

## Project context

- Read `AGENTS.md` and the Clerk, Clerk Setup, and Plugin Management skills. Checked the plugin catalog and local Codex plugin cache. Found project-local Clerk skills, with no confirmed Clerk plugin installation.
- Inspected `package.json`, `package-lock.json`, `next.config.ts`, `.gitignore`, `eslint.config.mjs`, and the routes and components in `app/` and `components/`. The repo root is the existing npm web workspace. It uses Next.js 16.4.6 App Router with Cache Components enabled. No existing auth SDK, proxy, auth routes, session code, user store, or shadcn configuration was found.
- Read the installed Next.js layout, proxy, and environment variable guides. Consulted the [Clerk App Router quickstart](https://clerk.com/docs/nextjs/getting-started/quickstart.md?manual=1) and [CLI guide](https://clerk.com/docs/cli).

## Implementation

1. After approval, show the Clerk plugin card using the provided ID if installation remains unconfirmed. Wait for the user's installation result and verify it. If the card is unavailable or rejects the ID, use the approved `npx -y plugins add clerk/skills --yes` fallback.
2. Check local CLI sign-in without displaying credentials. If needed, have the user run `npx -y clerk@latest auth login` in their host terminal. After authentication, run `npx -y clerk@latest init --app app_3MnDKd7PWkuLbYnJW4N9YFle3Qo` in the repo root. Add `--no-skills` when the plugin or existing local skills satisfy the setup requirement. Use Clerk's manual quickstart for anything the CLI leaves incomplete.
3. Add `ClerkProvider` inside `body` and Clerk middleware in the root `proxy.ts`. Keep the existing public routes accessible while signed out. Put the home header's signed-out buttons and signed-in account control under `Suspense`. Fit the controls into the current account area and leave the decorative notification bell in place. If the CLI creates dedicated sign-in or sign-up pages, verify their catch-all routing and `Suspense` boundaries.
4. Add a placeholder-only `.env.example` and ignore local credentials and Clerk metadata as needed. Run the checks and start the development server.

## Expected files

- `package.json` and `package-lock.json` for the Clerk Next.js SDK.
- `app/layout.tsx`, `proxy.ts`, `app/page.tsx`, and `app/home.css` for the provider, middleware, and header.
- `.env.example` and `.gitignore` for environment configuration. The CLI may also generate sign-in and sign-up routes and ignored local environment and linking files.

## Security and scope

- Use only the selected development application. Preserve any working Clerk keys and stop for confirmation if an existing project link points to a different application.
- Keep `CLERK_SECRET_KEY` server-side. Expose only `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` to the browser. Do not open or print existing environment or claim files, or commit credentials.
- Keep this task to authentication setup. Obtain approval before creating a test user in the existing Clerk application. Account settings and Organizations are follow-up decisions.

## Acceptance and verification

- `npx -y clerk@latest doctor`, `npx tsc --noEmit`, `npm run lint`, and `npm run build` succeed. `npm run dev` serves `/` and `/design-system`, and the home header exposes account actions appropriate to the current session.
- Open `/` in a private browser window using the URL printed by `npm run dev`. Confirm Sign in and Sign up are visible and the course section remains accessible.
- Open each auth action and confirm it loads its Clerk form. In the development instance, sign in with an existing test account or sign up as your first test user. Confirm the profile button appears in the home header. Open it, sign out, and confirm Sign in and Sign up return.
- Resize to 390px and verify the header controls remain accessible without horizontal overflow. Open `/design-system` while signed out and confirm it still loads.
