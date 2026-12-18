# Cleanism patterns

Anatomy and code for the recurring screens. The symbols in the sketches only mark where a Lucide icon goes. Tokens (`var(--ui-…)`) and helpers come from `assets/theme.ts` and `assets/ui/`. Adapt names, routes and texts to the project; keep the structure and the numbers.

Contents: App shell · Switcher and menus · Page · Settings · Lists inside settings · Create panel · Details panel · Avatars and marks · Notes · Phones

---

## App shell

```
┌──────────────┬──────────────────────────────────────────────┐
│ [M] Name KEY ⇅ + │ Name › Settings › Members        [actions] │  ← PageHeader, 48 px
│              ├──────────────────────────────────────────────┤
│ ▦ Overview   │                                              │
│ ⚙ Settings   │            centered column, lots of air      │
│              │                                              │
│ Admin        │                                              │
│ ◍ People     │                                              │
│              │                                              │
│ (●) You      │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

- Sidebar: 240 px, `bgcolor: 'var(--ui-sidebar)'`, `borderRight: '1px solid var(--ui-hairline)'`, `position: sticky; top: 0; height: 100vh`, padding ~10 px.
- Top: the switcher (the context you're in: project, workspace, team) and a ghost `+` IconButton with a tooltip ("Create project") beside it.
- Then the context's pages, then other sections under a small gray label (`Typography variant="body2" color="textSecondary" sx={{ px: 1, pt: 2.5, pb: 0.5 }}`), then the signed-in person at the bottom above a hairline (avatar + name, opens the user menu: language, theme as `segments`, sign out).
- Nav items are `NavLink`s styled with `itemSx`, a 16 px Lucide icon, an optional gray hint (a key) at the end. Only pages that exist get an entry — never a link ahead of its page.
- Content: `flex: 1, minWidth: 0` on `background.default` (white). Each page renders its own `PageHeader`.
- Global utilities (notification bell, later search) live at the right end of the page's top bar (`PageHeader`), never in the sidebar header — the switcher keeps its full width there. On phones they sit in the slim top bar next to the avatar.

```tsx
<Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
  <Box sx={{ display: { xs: 'none', md: 'block' }, width: 240, flexShrink: 0, position: 'sticky', top: 0, height: '100vh',
             bgcolor: 'var(--ui-sidebar)', borderRight: '1px solid var(--ui-hairline)' }}>
    <Sidebar withAccount />
  </Box>
  <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
    {/* phones only: slim top bar, see "Phones" */}
    <Box component="main" sx={{ flex: 1, minWidth: 0 }}><Outlet /></Box>
  </Box>
  <Drawer open={drawerOpen} onClose={…} sx={{ display: { md: 'none' } }}
          slotProps={{ paper: { sx: { width: 264, bgcolor: 'var(--ui-sidebar)' } } }}>
    <Sidebar onNavigate={() => setDrawerOpen(false)} />
  </Drawer>
</Box>
```

Nav list:

```tsx
<Stack component="ul" spacing={0.25} sx={{ listStyle: 'none', m: 0, p: 0 }}>
  {items.map(({ to, label, icon: Icon, hint, end }) => (
    <li key={to}>
      <Box component={NavLink} to={to} end={end} sx={itemSx}>
        <Icon size={16} aria-hidden />
        <Box component="span" sx={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{label}</Box>
        {hint && <Box component="span" className="hint" sx={{ fontSize: '0.75rem' }}>{hint}</Box>}
      </Box>
    </li>
  ))}
</Stack>
```

## Switcher and menus

- The trigger is a `ButtonBase` with `itemSx` (min height 32): `Mark`, bold name, gray key, `ChevronsUpDown` 14 px. `aria-haspopup="dialog"`, `aria-expanded`.
- The panel is a `Popover` (width ~264, `p: 0.5`, `mt: 0.5`) whose items are plain links/buttons marked `data-menu-item`, all styled with `itemSx`. `onKeyDown={onMenuKeyDown}` and `focusMenu(panel)` on enter (from `ui/menuKeys.ts`) give arrows, Home/End and type-ahead.
- First item: "Create …" with a `Plus` icon; a hairline (`borderTop: '1px solid var(--ui-hairline)', my: 0.5, mx: -0.5`); the list; secondary groups (e.g. "Archived") under a small gray label.
- User menu: same popover; who is signed in at the top (avatar 32, name, gray email), a hairline, rows "Language | segments", "Theme | segments" (label gray left, `segments` right), a hairline, the links (`Settings`, …) and "Sign out" with `LogOut`, icons 16 px gray.
- Radii run parallel: rows 10 px, the panel pads 4 px, so the panel is 14 px. Sharper rows in a rounder panel (or the reverse) is what makes a menu look "off" even when nobody can say why.
- One left edge: the rows' text, group labels ("Thinking effort"), the header and setting rows all start at the same x (the row's 10 px padding inside the 4 px panel padding, so `px: 1.25` on non-row content). Full-width controls (a `segments` with `fullWidth`) and hover backgrounds share the row's outer edge instead.
- A row with a description: name 13 px on top, the description 12 px `text.secondary` under it, `lineHeight: 1.35` on both, the row's 6 px vertical padding around them. The current choice gets a `Check` (16 px) at the right, not MUI's `selected` (that tints the row with the accent).
- Group separators are a `Box` hairline (`borderTop: '1px solid var(--ui-hairline)', my: 0.5, mx: -0.5`), not MUI's `Divider`: inside a `Menu` a `Divider` after a `MenuItem` gets 8 px margins from a higher-specificity rule and stops short of the edges.

## Page

```tsx
<PageHeader crumbs={[{ label: project.name, to: `/projects/${key}` }, { label: 'Settings' }]}
            actions={<Button variant="contained" startIcon={<Plus size={16} />}>Create</Button>} />
<PageBody width={960}>
  <Typography variant="h1">Board</Typography>
  …
</PageBody>
```

- One page title (h1, 20 px). No subtitle banner, no hero, no card around the content.
- Actions in the header are few: one primary (contained) at most, the rest secondary (`variant="text" color="inherit"`, gray fill) or ghost icon buttons with tooltips.
- Set the document title per page: `"Members · Settings · WEB · App"`.

## Settings

```tsx
<PageHeader crumbs={[{ label: name, to: base }, { label: 'Settings', to: settings }, { label: tabLabel }]} />
<PageBody width={640}>
  <Typography variant="h1">Settings</Typography>
  <Box sx={{ mt: 2 }}><SettingsTabs label="Settings" tabs={[{ to: settings, label: 'General' }, { to: `${settings}/members`, label: 'Members' }]} /></Box>
  <Box sx={{ mt: 4 }}>
    <SettingsSection title="Details" description="How the project appears to everyone.">
      <SettingRow label="Name" labelFor={nameId} status={<SavedHint shown={saved} text="Saved" />}>
        <TextInput id={nameId} fullWidth value={name} onChange={…} onBlur={save} onKeyDown={(e) => e.key === 'Enter' && save()} />
      </SettingRow>
    </SettingsSection>
  </Box>
</PageBody>
```

- Each tab is a route (`/…/settings`, `/…/settings/members`), so reload and back work. Tabs a person can't use aren't shown; one tab alone means no tab bar.
- Rows save on their own: text on blur/Enter, selects on change. `const [saved, markSaved] = useSaved()`; call `markSaved()` after the server confirmed. Errors appear under the control in the accent color.
- Dangerous actions get their own tab or section at the end ("Delete"), confirmed in place: a sentence about what's lost, a field where the person types the name/key, then the button. No pop-up.
- Reversible actions (archive, deactivate) need no confirmation, or at most an in-row one.

## Lists inside settings

```
Members
Owners change the settings, the columns and who is in the project.
[🔍 Add a person by name or email                         ]   ← inline add, a TextInput/Autocomplete
(●) Tim Alexander (you)          tim@…            Owner ⌄
(●) Ada Admin                    ada@…            Member ⌄   [×] ← ghost, shows on hover/focus
```

- The add control sits at the top of the list as a field or a "+ New column" row — never an "Add" button that opens a dialog.
- Rows: flat, `py: 1.25`, `borderBottom: '1px solid var(--ui-hairline)'`; avatar 28, name (550), gray email/meta in `body2`; controls right-aligned (`QuietSelect dense`).
- Small gray column headers (`body2`, `text.secondary`) only when the row has several value columns (Name · Category · WIP limit).
- Row actions are ghost `IconButton`s (16 px Lucide) visible on row hover and on focus (`'& .row-action': { opacity: 0 }, '&:hover .row-action, &:focus-within .row-action': { opacity: 1 }` — opacity here hides a control, it never dims text). On touch devices keep them visible.
- Confirm in place: the row expands below itself with one sentence and two buttons (secondary "Cancel", primary action), in a `role="group"` with an aria-label.
- Reorder with a drag handle (`GripVertical`) plus up/down buttons or keyboard for accessibility.

## Create panel

A roomy panel like Linear's "New issue", never a small dialog with a title bar and an actions bar.

```tsx
<Dialog open onClose={onClose} fullWidth maxWidth={false}
  sx={{ '& .MuiDialog-container': { alignItems: 'flex-start' } }}
  slotProps={{ paper: { 'aria-label': 'Create project', sx: { width: 720, maxWidth: 'calc(100vw - 32px)', m: 0, mt: { xs: '8vh', md: '12vh' } } } }}>
  <Box component="form" noValidate onSubmit={submit}>
    <Box sx={{ px: 3, pt: 2.5, pb: 2.5 }}>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 1.5 }}>Create project</Typography>
      <InputBase autoFocus fullWidth placeholder="Project name" value={name} onChange={…}
        inputProps={{ 'aria-label': 'Name' }}
        sx={{ fontSize: '1.25rem', fontWeight: 550, letterSpacing: '-0.01em', '& input': { p: 0 },
              '& input::placeholder': { color: 'text.secondary', opacity: 1 }, '& input:focus-visible': { outline: 'none' } }} />
      {/* optional: description as a borderless multiline InputBase below */}
      <Stack direction="row" sx={{ mt: 2.5, gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* properties as chips: label + value on a gray well, 28 px */}
        <Box component="label" sx={chip}>…</Box>
        <QuietSelect dense value={…} sx={{ bgcolor: 'var(--ui-hover)' }}>…</QuietSelect>
      </Stack>
    </Box>
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: 3, py: 1.5, borderTop: '1px solid var(--ui-hairline)' }}>
      <Typography variant="body2" color="textSecondary">Esc to close</Typography>
      <Button type="submit" variant="contained" disabled={saving}>Create project</Button>
    </Box>
  </Box>
</Dialog>
```

Chip look:

```ts
const chip = {
  display: 'inline-flex', alignItems: 'center', gap: 0.75, height: 28, pl: 1, borderRadius: '6px',
  bgcolor: 'var(--ui-hover)',
  '&:has(input:focus-visible)': { outline: '2px solid var(--mui-palette-primary-main)', outlineOffset: 2 },
  '@media (pointer: coarse)': { height: 40 },
}
```

- Enter creates (Cmd/Ctrl+Enter when there's a multiline field), Esc closes. A global shortcut (e.g. `c`) can open it; show it in the button's tooltip.
- After creating, go to the new thing (or keep the panel for "create more" if the product needs it).
- Server validation errors appear under the field in the accent color; a generic failure replaces the Esc hint in the footer (`role="alert"`).

## Details panel (Jira-like item view)

```
WEB-12  ·  Fix sign-in on Safari                              [⋯ few actions]
┌───────────────────────────────────────────┬──────────────────────────────┐
│ Description (click to edit, Markdown)     │ ◷ Status      In progress ⌄  │
│                                           │ (●) Assignee  Tim Alexander  │
│ Sub-tasks                                 │ (●) Reporter  Ada Admin      │
│ + Add sub-task                            │ ⚑ Priority    High           │
│                                           │ ◇ Type        Bug            │
│ Activity                                  │ # Labels      safari, login  │
│ Ada changed Status to In progress · 2h    │ ▣ Due date    12 Dec 2026    │
└───────────────────────────────────────────┴──────────────────────────────┘
```

- Opened from a list or board, it's a large centered landscape panel like Jira's issue view — about 92 % of the screen (`width: 92vw; height: 92vh; m: 0; maxWidth/maxHeight: none; borderRadius: 10px`, full screen on phones) — never a half-screen drawer from the right. A 48 px header bar holds the type icon, the key (link to the item's own page), "open as page" and close. It also exists as its own page with its own URL.
- Inside the panel: two columns that fill the height and scroll on their own — the content in a readable column on the left (`px: 6`, `maxWidth: ~780`), the details in a fixed ~380 px column on the right behind a 1 px hairline (`px: 3`). On the item's own page: a grid `minmax(0, 1fr) 340px` in the page column. On phones: one column, details right after the title.
- Details labels get enough room (~136 px) that labels like "Zugewiesen an" never wrap.
- Each details row: 16 px Lucide icon + gray label (fixed width ~110 px) | the value as a `ButtonBase` with `valueSx` (reads as text, hairline on hover) that turns into a quiet select / picker / date input on click and saves on its own, optimistically.
- Title edits in place (same big type as the create panel's title). Description: rendered Markdown; click to edit in a borderless multiline field; Esc cancels, blur/Cmd+Enter saves.
- The same view works as a side panel over a list/board and as its own page (with its own URL).

## Avatars and marks

- Photo if there is one, else initials on `var(--ui-avatar-bg)` in `text.primary`, never rainbow colors. Draw initials via CSS (`data-initials` + `&::before { content: attr(data-initials) }`) so screen readers don't read "AA" inside a labeled button.
- Things without photos (projects, workspaces) get a `Mark`: first letter on the same gray, radius 5.

## Notes

- After something that moved the person elsewhere (left a project, deleted something), a quiet `Snackbar` at the bottom center: one sentence, 5 s, styled by the theme (paper, hairline ring, 13 px).
- Inline status ("Saved") beats snackbars for edits on the current page.

## Phones

- Below `md`: no sidebar; a slim sticky top bar (52 px, hairline bottom) with a menu `IconButton` (opens the sidebar in a `Drawer`), the app name, and the avatar (user menu) on the right. `PageHeader` hides itself; the page title carries the context.
- Rows stack (label above control); create panels use `maxWidth: calc(100vw - 32px)` and start at ~8 vh.
- Touch targets ≥ 40 px via `@media (pointer: coarse)` (buttons, items, fields, chips, segments). Row actions stay visible on touch.
