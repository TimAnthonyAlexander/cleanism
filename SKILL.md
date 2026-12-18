---
name: cleanism
description: Tim's "cleanism" design language for React + MUI web apps — calm, whitespaced, Apple/Linear-like UI built on MUI without ever looking like Material/Android, the feel of a leaner, more comfortable Jira. Use it whenever you build, restyle or review any UI in a React + MUI project (pages, app shells, sidebars, settings, forms, lists, dialogs and create panels, menus, empty states, themes), when setting up a new MUI theme, and whenever the user says a screen looks like default MUI, Material, Android or "vibecoded", or asks for it to be clean, modern, Apple-like, Linear-like, "like Jira but nicer" — even if they never say "cleanism".
---

# Cleanism

A design language for internal tools and product UIs on React + MUI: quiet, spacious, keyboard-friendly, with one accent color and almost no chrome. Structure feels familiar (like Jira or Linear: sidebar, breadcrumb, tabs, details panels), the surface feels like an Apple app.

MUI stays as the engine — its components handle focus, keyboard, popovers, accessibility — but **nothing ships with MUI's stock look**. Every component is styled deliberately with theme overrides and inline `sx` built on a small set of tokens. People recognize the Material look instantly (floating-label outlined fields, ripples, elevation shadows, uppercase buttons, the stock dialog with a title bar and an actions bar) and read it as "default, unfinished, Android". Cleanism removes all of that.

## The principles (and why)

1. **Calm structure over decoration.** A thin header with a breadcrumb, then a narrow centered column with lots of air. No banners, no cards around content, no boxes inside boxes. Grouping comes from whitespace, alignment and 1 px hairlines — that's what makes a screen read as "designed" rather than "assembled".
2. **One accent, used rarely.** The brand color appears on the one primary action of a view, on keyboard focus rings and on real alerts. Selected items, links and hover states are neutral grays. When red/blue/whatever is everywhere it stops meaning anything.
3. **Hierarchy through type, not color.** One typeface (Inter, variable), two weights (400 and ~550), a small scale: 20 px page title, 14 px section title, 13 px UI text, 12 px meta. Secondary text is a mid gray, never dimmed with `opacity` (fails contrast).
4. **Quiet controls.** Inputs have no border at rest (a faint gray well, or nothing in lists), a hairline on hover, the accent ring on focus. Labels sit left of the control in rows, or small and gray above it. Selects show the value and a small chevron. Buttons are compact (32 px, 28 px small), sentence case, flat.
5. **Rows, not forms.** Settings and detail views are rows: label left, control right, hairline between rows. Changes save on their own (on blur, Enter, select) with a quiet "Saved" — no Save buttons, no long stacked forms.
6. **Everything is navigable.** Every sub-view is a tab with its own URL (back/forward, reload and links land exactly there). Menus and lists work with arrows, Home/End, type-ahead, Enter and Esc. Shortcuts appear in tooltips.
7. **No small modals.** Creating something happens in a roomy panel (~720 px, near the top, big borderless title, properties as chips in one row, Enter creates, Esc closes). Confirmations happen in place (a row expands to ask; a delete section asks for the name right there), not in pop-up boxes. Adding to a list is an inline row at its top.
8. **Icons carry meaning.** Lucide only, one stroke, 16 px inline and 20 px in toolbars, monochrome (`text.secondary`, `text.primary` when active). Every nav item and every field in a details panel gets one. Never emoji.
9. **Instant.** Optimistic updates; no spinner on every click; pages render from cached data and refresh quietly.
10. **Phones are first-class.** At 375 px the sidebar becomes a drawer behind a slim top bar, rows stack (label above control), touch targets are ≥ 40 px (`@media (pointer: coarse)`).

## Setting up a project

1. Dependencies: `@mui/material @emotion/react @emotion/styled @fontsource-variable/inter lucide-react` (plus `react-router` for link-tabs and breadcrumbs).
2. Copy `assets/theme.ts` into the app, set `ACCENT` (and its dark-mode variant — see the comment there about contrast). It defines the tokens as CSS variables (`--ui-sidebar`, `--ui-hairline`, `--ui-hover`, `--ui-selected`, `--ui-fill`, `--ui-field-border`, `--ui-avatar-bg`, `--ui-shadow`) for light and dark, Inter, the type scale, compact buttons, no ripple, one floating shadow, quiet menus/popovers/dialogs/tooltips/snackbars.
3. Import the font once: `import '@fontsource-variable/inter'`.
4. Put the snippet from `assets/index-head.html` into `index.html` so a saved dark choice applies before first paint (no white flash). Light is the default, even on dark OSes; the user switches.
5. Copy `assets/ui/` (shared building blocks) into `src/ui/`: `page.tsx` (PageHeader + PageBody), `settings.tsx` (SettingsTabs, SettingsSection, SettingRow, SavedHint), `fields.tsx` (TextInput, QuietSelect, Field), `useSaved.ts`, `item.ts` (itemSx, valueSx, visuallyHidden), `menuKeys.ts` (arrow-key menus), `EmptyState.tsx`, `Mark.tsx` (letter mark), `segments.ts` (segmented control). Adapt imports (router, i18n) to the project.

Screens then style themselves with inline `sx` on MUI components using those tokens (`'var(--ui-hairline)'`, `bgcolor: 'var(--ui-hover)'`, `color: 'text.secondary'`). Extract a shared component only when a pattern really repeats.

## Building screens

Read `references/patterns.md` before building any of these — it has the anatomy and code for each:

- **App shell**: full-height sidebar (~240 px, `--ui-sidebar`, hairline right), switcher at the top, the context's pages, a small gray group label for other sections, the signed-in person at the bottom; content on white; phone: slim top bar + drawer.
- **Page**: `PageHeader` (48 px, breadcrumb with chevrons, the page's few actions right) + `PageBody` (centered column; 640 px for settings, ~960 px default).
- **Settings**: page title, link-tabs, sections (14 px title + one gray sentence) with `SettingRow`s; autosave with `useSaved`.
- **Lists in settings** (members, columns, people): inline add at the top, flat rows with small gray column headers, quiet selects in rows, row actions as ghost icons on hover, confirm in place.
- **Create panel**: the roomy Linear-"New issue" style panel.
- **Switcher / menus / user menu**: small popovers (14 px radius, 4 px padding; 13 px rows of at least 30 px with real vertical padding and a 10 px radius, `itemSx` or the themed `MenuItem`), edge-to-edge hairlines between groups, every text in the panel on one left edge, keyboard via `menuKeys`.
- **Details panel** (Jira-like item view): main content left, a right column of rows "icon + label | value that edits in place" (`valueSx`).
- **Empty / not found / not allowed**: `EmptyState` — title, one sentence, the way forward.

## Words on screen

Short, specific, plain. Buttons are verbs ("Create project", "Add member"). Empty states say what to do in one sentence plus the action. No "Welcome to…", "Supercharge", "seamless", "powerful", no triplets ("Fast. Simple. Yours."), no "not just X, it's Y", at most one em-dash per page. Errors say what happened and what to do next. No lorem ipsum or fake data in shipped code. If the app is multilingual, write each language natively.

## Before calling a screen done

Go through `references/checklist.md`: the Material tells, the vibecoding tells, accessibility, and the review pass. Then actually look at it — screenshot every changed screen in light, dark and at 375 px — and for each element ask "would I notice if this were gone?" Remove what fails.
