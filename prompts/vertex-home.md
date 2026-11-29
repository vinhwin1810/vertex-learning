# Implement the Vertex home page

## Goal

Build the Vertex home page at `/` in the existing Next.js workspace. Use `design/vertex-home.png` as the source of truth for the 1024 × 1536 desktop view and adapt the layout to smaller screens.

## Project context

- Read `AGENTS.md`, inspected the reference, `package.json`, `next.config.ts`, `tsconfig.json`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, and the shared UI under `components/vertex/`.
- Read the installed Next.js 16.4.6 guides for layouts and pages, server and client components, CSS, and the public folder. No specialized project skill is needed for this local UI implementation with supplied artwork.
- The current root page is the Vertex design-system showcase. The app already loads Inter and Playfair Display locally and has shared wordmark, icon, search field, and course card components.

## Decisions and scope

- Move the showcase to `/design-system` and use `/` for the home page. Give each page its own title and description.
- Reuse the existing fonts and shared UI. Scope changes for the warm page background, diagonal border pattern, coral accents, button and card styling, and footer bars to the home page.
- Extract the avatar and three course marks from the supplied reference as individual local assets. Render the rest with semantic HTML and CSS.
- Populate the course section with the three courses and metadata shown in the reference. Point Courses, Explore Courses, and View all courses to the on-page course section. The course cards, My Learning, notifications, and profile are presentational here because their destination pages and services are outside this task.
- Use a small client component for the home search field and Command/Ctrl+K. Submitting a nonempty query shows that lesson search is unavailable and offers access to the course section. Wire real lesson search when its results route and backend are implemented.

## Files expected to change

- `app/page.tsx`, `app/home.css`, and `app/home-search.tsx` for the homepage and search field.
- `app/layout.tsx` and `app/design-system/page.tsx` for route metadata and the relocated showcase.
- `components/vertex/icon.tsx` and `components/vertex/primitives.tsx` for additions shared by the landing page and the showcase.
- `public/vertex-home/` for the individual artwork files.

## Requirements and acceptance criteria

- At 1024 × 1536, match the reference layout, copy, lettering, sizes, and spacing for the header, hero, search field, three course cards, and footer. Render the orange footer bars and diagonal outer edges in CSS.
- At tablet and mobile widths, reflow the navigation and course grid, keep the original reading order, and prevent clipping and horizontal overflow.
- Provide a labeled search input, visible keyboard focus, working shortcut, descriptive navigation, and heading hierarchy. Hide decorative icons and artwork from assistive technology where the adjacent text already supplies the name.
- All on-page course links reach the courses section. The design-system showcase stays accessible at its new route.

## Security and data handling

Use static sample data and local assets. The page requires no credentials, analytics, remote requests, search logs, progress writes, or authentication integration. Keep the homepage server-rendered apart from the interactive search field.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from the repository root. Start `npm run dev` and confirm that `/` and `/design-system` return HTTP 200. Studio deployment and MCP verification are outside this homepage UI task.

1. Open `/` on the running dev server at 1024 × 1536 and compare the header, hero, search field, cards, and footer to `design/vertex-home.png`.
2. Resize to 768px and 390px. Check the navigation, search field, course grid, and footer for clipping, overlap, or horizontal overflow.
3. Activate Courses, Explore Courses, and View all courses. Confirm each reaches the All Courses section.
4. Press Command+K or Ctrl+K, type `server components`, and press Enter. Confirm the field receives focus and the search availability message appears with a course link.
5. Open `/design-system` and verify the existing showcase renders under its own title.
