# Cleanism checklist

Run through this before calling any screen done, then look at the screen itself (light, dark, 375 px).

## Material tells (MUI defaults leaking through)

- Outlined or filled `TextField` with a floating label → `TextInput` / `QuietSelect` with a label left (row) or small grey above (`Field`).
- Ripple on click → the theme turns it off; don't re-enable it.
- Elevation shadows on cards/paper, or Paper/Card wrapping content → flat surface, whitespace, hairlines. Only floating things (menus, popovers, panels, drawer) get the one shadow.
- Uppercase or chunky buttons, several contained buttons in one view → sentence case, 32 px, one primary per view, the rest grey-fill or ghost.
- Stock `Dialog` with `DialogTitle` + `DialogActions`, or any small modal → the roomy create panel, or in-place confirmation.
- MUI's default `Tabs` (indicator bar animation, uppercase, full-width) → `SettingsTabs` link-tabs with their own URLs.
- `AppBar` + `Toolbar` + permanent `Drawer` scaffold → the cleanism shell (sidebar on `--ui-sidebar`, `PageHeader` per page).
- Accent-tinted selected states (red/blue background on the active nav item) → neutral `--ui-selected`.
- Default MUI blue/purple anywhere → the project's one accent.
- Dark mode with lightened, gradient-tinted paper → the theme removes MUI's overlay image; check dark screens.

## Vibecoding tells

- Purple-to-indigo gradients, glass/blur panels, glows, aurora backgrounds.
- Bento grids, cards inside cards inside cards.
- Several saturated colours competing; decorative status dots or coloured side bars that encode nothing.
- Emoji as icons or bullets → Lucide, consistent size and stroke.
- Generic copy: "The future of X", "Supercharge", "seamless", "powerful", triplets, "not just X, it's Y", em-dashes everywhere, every sentence the same length.
- Scaffolding left behind: lorem ipsum, fake names and testimonials, "Most popular" badges, (555) numbers, dead nav items or links ahead of their pages.
- Missing fundamentals: no real `<title>` per page, default Vite title, no favicon, no viewport meta, broken at 375 px.

## Accessibility (WCAG 2.1 AA)

- Text contrast ≥ 4.5:1 in both modes. Secondary text is a grey that passes, never content dimmed with `opacity`. In dark mode the accent gets lighter for text; accent surfaces carry near-black text.
- Visible focus everywhere (the accent ring); focus never hidden under a neighbour (`zIndex: 1` on focused segments).
- Every icon-only button has an `aria-label` and a tooltip; decorative icons are `aria-hidden`.
- Labels are real labels (`htmlFor`/`id`) or `aria-label`; hints and errors linked with `aria-describedby`.
- Menus/popovers: keyboard (arrows, Home/End, type-ahead, Esc), focus moves in on open and back on close.
- "Saved" and similar status text in a `role="status"` element that's always present.
- Touch targets ≥ 40 px on coarse pointers.
- `prefers-reduced-motion` turns transitions off (the theme does it).
- Run axe (e.g. `@axe-core/playwright`) on every page in light and dark.

## Review pass

1. Screenshot every changed screen: desktop light, desktop dark, 375 px (one theme is enough there).
2. For every element ask "would I notice if this were gone?" Remove what fails.
3. Is there exactly one primary action per view? Is the accent used only for that, focus and real alerts?
4. Does every sub-view have its own URL? Does reload/back land where you were?
5. Do edits save on their own, instantly, with a quiet confirmation?
6. Compare side by side with Linear or a well-made Apple app: does anything look heavier, louder or more boxed than it needs to?
