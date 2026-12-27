/*!
 * Color mode toggler for Bootstrap's docs (https://getbootstrap.com/)
 * Copyright 2011-2023 The Bootstrap Authors
 * Licensed under the Creative Commons Attribution 3.0 Unported License
 * (https://creativecommons.org/licenses/by/3.0/).
 * Updates for {pkgdown} by the {bslib} authors, also licensed under CC BY 3.0
 * (https://creativecommons.org/licenses/by/3.0/).
 * ESM-verse modifications: dark botanical-slate default, guarded storage access,
 * strict theme allowlist validation, and responsive table scroll wrapper.
 */

const VALID_THEMES = ['light', 'dark', 'auto']

const getStoredTheme = () => {
  try {
    const val = window.localStorage.getItem('theme')
    return VALID_THEMES.includes(val) ? val : null
  } catch (e) {
    return null
  }
}

const setStoredTheme = theme => {
  if (!VALID_THEMES.includes(theme)) {
    return
  }
  try {
    window.localStorage.setItem('theme', theme)
  } catch (e) {
    // Ignore storage denial in strict-privacy or sandboxed contexts
  }
}

const getPreferredTheme = () => {
  const storedTheme = getStoredTheme()
  if (storedTheme) {
    return storedTheme
  }
  return 'dark'
}

const setTheme = theme => {
  const safeTheme = VALID_THEMES.includes(theme) ? theme : 'dark'
  if (safeTheme === 'auto') {
    document.documentElement.setAttribute(
      'data-bs-theme',
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    )
  } else {
    document.documentElement.setAttribute('data-bs-theme', safeTheme)
  }
}

function bsSetupThemeToggle() {
  'use strict'

  const showActiveTheme = (theme, focus = false) => {
    var activeLabel, activeIcon;

    document.querySelectorAll('[data-bs-theme-value]').forEach(element => {
      const buttonTheme = element.getAttribute('data-bs-theme-value')
      const isActive = buttonTheme == theme

      element.classList.toggle('active', isActive)
      element.setAttribute('aria-pressed', isActive)

      if (isActive) {
        activeLabel = element.textContent;
        activeIcon = element.querySelector('span').classList.value;
      }
    })

    const themeSwitcher = document.querySelector('#dropdown-lightswitch')
    if (!themeSwitcher) {
      return
    }

    themeSwitcher.setAttribute('aria-label', activeLabel)
    themeSwitcher.querySelector('span').classList.value = activeIcon;

    if (focus) {
      themeSwitcher.focus()
    }
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    const storedTheme = getStoredTheme()
    if (storedTheme === 'auto') {
      setTheme('auto')
    }
  })

  window.addEventListener('DOMContentLoaded', () => {
    showActiveTheme(getPreferredTheme())

    document
      .querySelectorAll('main table')
      .forEach(tbl => {
        if (tbl.parentElement && (
          tbl.parentElement.classList.contains('esm-table-wrap') ||
          tbl.parentElement.classList.contains('table-responsive')
        )) {
          return
        }
        const wrap = document.createElement('div')
        wrap.className = 'esm-table-wrap'
        tbl.classList.add('esm-wrapped-table')
        tbl.parentNode.insertBefore(wrap, tbl)
        wrap.appendChild(tbl)
      })

    document
      .querySelectorAll('[data-bs-theme-value]')
      .forEach(toggle => {
        toggle.addEventListener('click', () => {
          const theme = toggle.getAttribute('data-bs-theme-value')
          setTheme(theme)
          setStoredTheme(theme)
          showActiveTheme(theme, true)
        })
      })
  })
}

setTheme(getPreferredTheme());
bsSetupThemeToggle();
