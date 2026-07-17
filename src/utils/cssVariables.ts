export function applyTheme(themeName) {
  document.documentElement.setAttribute('data-theme', themeName)
}

export function getCssVariable(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}