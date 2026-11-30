/**
 * A segmented control (sx for MUI's ToggleButtonGroup): one grey well, the chosen part on
 * paper with a hairline shadow, like macOS. For two or three short choices (EN | DE,
 * Light | Dark); more choices belong in a QuietSelect.
 *
 *   <ToggleButtonGroup exclusive size="small" value={mode} onChange={…} sx={segments}>
 *     <ToggleButton value="light">Light</ToggleButton>
 *     <ToggleButton value="dark">Dark</ToggleButton>
 *   </ToggleButtonGroup>
 */
export const segments = {
  bgcolor: 'var(--ui-hover)',
  borderRadius: '6px',
  p: '2px',
  gap: '2px',
  '& .MuiToggleButtonGroup-grouped': {
    border: 0,
    borderRadius: '5px !important',
    m: 0,
    px: 1.25,
    height: 24,
    fontSize: '0.75rem',
    fontWeight: 400,
    textTransform: 'none',
    color: 'text.secondary',
    '&:hover': { bgcolor: 'transparent', color: 'text.primary' },
    '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'background.paper', color: 'text.primary', fontWeight: 550, boxShadow: '0 1px 2px rgba(0, 0, 0, 0.12)' },
    // The focus ring isn't hidden under the neighbouring button
    '&.Mui-focusVisible': { zIndex: 1 },
    '@media (pointer: coarse)': { height: 36, minWidth: 40 },
  },
} as const
