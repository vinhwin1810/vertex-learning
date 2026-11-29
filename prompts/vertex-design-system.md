# Implement the Vertex design system

## Goal

Build the reusable Vertex design system and render its reference sheet at `/` in the existing Next.js app. Use `design/vertex-designsystem.png` as the source for the 1024 × 1536 desktop layout, typography, copy, color, spacing, iconography, and component specimens. Recreate the sheet with live HTML and CSS.

## Project context

- Read `AGENTS.md`, inspected `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `package.json`, `tsconfig.json`, and `next.config.ts`, and reviewed the supplied PNG.
- Read the installed Next.js guides for layouts and pages, server and client components, CSS, and font optimization under `node_modules/next/dist/docs/01-app/01-getting-started/`.
- No specialized project skill applies to this local CSS and component work. The existing root package is the web workspace. It uses Next.js 16.4.6 and Tailwind 4.3.3, has a starter route, and has no shared UI components to reuse.

## Decisions and scope

- Replace the starter homepage with the reference sheet. Keep the sheet in the existing web workspace.
- Use Tailwind theme tokens and named semantic CSS variables for values shared across the platform. Keep reference-sheet layout rules local to the showcase so the UI primitives can be used independently.
- Set Inter and Playfair Display through `next/font`. Prefer local, licensed font files if the build environment cannot fetch Google Fonts. Use the board’s compact desktop scale for specimens while exposing the full-size values documented by the reference for product UI.
- Treat the sample course, lessons, resource, and navigation as showcase data. Native controls and local preview interactions demonstrate their behavior without creating product routes or requiring backend services.
- Preserve desktop panel ordering and grouping. Below desktop, reduce columns and stack panels in their original reading order.

## Files expected to change

- `app/globals.css` for Tailwind theme tokens and base styles.
- `app/layout.tsx` for fonts and Vertex metadata.
- `app/page.tsx` and `app/design-system.css` for the reference sheet.
- `components/vertex/` for shared UI, icon glyphs, and the interactive specimens where needed.
- `app/fonts/` for local font files and license notices.
- Exclude the standalone skill examples from the web TypeScript check. Keep the sheet CSS under prefixed selectors to work with the existing Tailwind loader.

## Requirements and acceptance criteria

- Match the board’s Vertex wordmark, introductory panel, pale background, outlined panels, and original desktop grouping. Include all 14 named sections, in order, with the supplied examples and copy.
- Expose the five primary and eight neutral swatches, Playfair Display and Inter, the eight type styles, the 4px spacing base and displayed scale, six radii, and four shadows. Keep token values shared between the specimens and reusable styles.
- Reproduce the outline and filled icon rows. Provide primary, secondary, tertiary, and text buttons with default, hover, and disabled states. Provide the search input, shortcut hint, select, and visible keyboard focus.
- Include Video, Lesson, and Popular badges, the four lesson statuses, and the 35% progress specimen. Implement reusable course, video result, lesson result, and resource cards with the content shown in the reference.
- Include the brand navigation, breadcrumbs, pagination, and four design principles. Give interactive specimens reachable focus, accessible names, and working local behavior where applicable. A disabled native button must remain inert.
- Compare the page against the PNG at 1024 × 1536. At 768px and 390px, make sure every section stays readable and the page has no horizontal overflow. Use semantic headings, labels, native controls, and an accessible progress value.

## Security and data handling

Keep the showcase static aside from local UI state. It needs no credentials, remote data, backend writes, analytics, or runtime third-party requests. Keep the route server-rendered by default and limit client code to interactive specimens.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, and `npm run build` from the repo root. Start `npm run dev`, verify the route returns HTTP 200, and perform the browser checks below. Studio deployment and live MCP verification are outside this CSS and UI task.

1. Open `http://localhost:3000/` at 1024 × 1536. Compare the panel arrangement, swatches, type specimens, cards, and footer with `design/vertex-designsystem.png`.
2. Resize to widths of 768px and 390px. Scroll from the introduction to Principles and check for clipping, overlap, or horizontal overflow.
3. Tab through the interactive examples. Check focus rings, type in the search field, use Command+K or Ctrl+K to focus it, change the select, and select another page in the pagination specimen. Compare the visible default, hover, and disabled button rows.
4. Verify the progress specimen exposes a 35 percent value and that the navigation and breadcrumbs have meaningful accessible labels.
