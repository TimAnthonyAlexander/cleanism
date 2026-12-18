import { Fragment, type ReactNode } from 'react'
import { Box, Link, Typography } from '@mui/material'
import { ChevronRight } from 'lucide-react'
import { Link as RouterLink } from 'react-router'

export type Crumb = { label: string; to?: string }

/**
 * The bar at the top of every page: where you are as a breadcrumb (Website › Settings ›
 * Members) on the left, the page's few actions on the right. No banner below it. Hidden on
 * phones, where the slim top bar of the shell takes its place.
 */
export function PageHeader({ crumbs, actions, label = 'Breadcrumb' }: { crumbs: Crumb[]; actions?: ReactNode; label?: string }) {
  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        gap: 2,
        height: 48,
        px: 3,
        borderBottom: '1px solid var(--ui-hairline)',
      }}
    >
      <Box component="nav" aria-label={label} sx={{ flex: 1, minWidth: 0 }}>
        <Box component="ol" sx={{ display: 'flex', alignItems: 'center', gap: 0.75, listStyle: 'none', m: 0, p: 0, minWidth: 0 }}>
          {crumbs.map((crumb, i) => {
            const last = i === crumbs.length - 1
            return (
              <Fragment key={`${i}-${crumb.label}`}>
                {i > 0 && <Box component="li" aria-hidden sx={{ display: 'flex', color: 'text.secondary' }}><ChevronRight size={14} /></Box>}
                <Box component="li" sx={{ minWidth: 0 }}>
                  {crumb.to && !last ? (
                    <Link component={RouterLink} to={crumb.to} underline="none" color="textSecondary" noWrap sx={{ display: 'block', '&:hover': { color: 'text.primary' } }}>
                      {crumb.label}
                    </Link>
                  ) : (
                    <Typography noWrap aria-current={last ? 'page' : undefined} sx={{ fontWeight: last ? 550 : 400 }}>{crumb.label}</Typography>
                  )}
                </Box>
              </Fragment>
            )
          })}
        </Box>
      </Box>
      {actions}
    </Box>
  )
}

/** The page's content: a centered column of the given width with air around it (640 for settings) */
export function PageBody({ width = 960, children }: { width?: number; children: ReactNode }) {
  return (
    <Box sx={{ px: { xs: 2, md: 5 }, pt: { xs: 3, md: 5 }, pb: 8 }}>
      <Box sx={{ maxWidth: width, mx: 'auto' }}>{children}</Box>
    </Box>
  )
}
