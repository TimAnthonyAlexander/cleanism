import type { KeyboardEvent } from 'react'

// Keyboard for menu-like panels (the project switcher, the user menu) whose items are
// ordinary links and buttons marked data-menu-item: arrows and Home/End move between
// them, a letter jumps to the next item starting with it. Tab, Enter and Esc work as usual.

const items = (panel: HTMLElement) => [...panel.querySelectorAll<HTMLElement>('[data-menu-item]')].filter((el) => !el.hasAttribute('disabled'))

export function onMenuKeyDown(e: KeyboardEvent<HTMLElement>) {
  const list = items(e.currentTarget)
  if (list.length === 0) return
  const at = list.indexOf(document.activeElement as HTMLElement)
  const go = (index: number) => {
    e.preventDefault()
    list[(index + list.length) % list.length].focus()
  }

  if (e.key === 'ArrowDown') go(at + 1)
  else if (e.key === 'ArrowUp') go(at < 0 ? list.length - 1 : at - 1)
  else if (e.key === 'Home') go(0)
  else if (e.key === 'End') go(list.length - 1)
  else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const letter = e.key.toLowerCase()
    const next = [...list.slice(at + 1), ...list.slice(0, at + 1)].find((el) => el.textContent?.trim().toLowerCase().startsWith(letter))
    if (next) {
      e.preventDefault()
      next.focus()
    }
  }
}

/** Focuses the panel's current item (aria-current), else its first one */
export function focusMenu(panel: HTMLElement | null) {
  const list = panel ? items(panel) : []
  ;(list.find((el) => el.getAttribute('aria-current') === 'page') ?? list[0])?.focus()
}
