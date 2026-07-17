import { ref } from 'vue'
import { themes, themeList } from '../config/themes'
import { applyTheme } from '../utils/cssVariables'

const currentTheme = ref('light')

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem('kanban-theme')
    if (saved && themes[saved]) {
      currentTheme.value = saved
      applyTheme(saved)
    }
  } catch {
    // ignore
  }
}

loadSavedTheme()

export function useTheme() {
  function setTheme(name) {
    if (!themes[name]) return
    currentTheme.value = name
    applyTheme(name)
    try {
      localStorage.setItem('kanban-theme', name)
    } catch {
      // ignore
    }
  }

  function previewTheme(name) {
    if (!themes[name]) return
    applyTheme(name)
  }

  function cancelPreview() {
    applyTheme(currentTheme.value)
  }

  function cycleTheme() {
    const index = themeList.findIndex(t => t.name === currentTheme.value)
    const next = themeList[(index + 1) % themeList.length]
    setTheme(next.name)
  }

  return { currentTheme, setTheme, previewTheme, cancelPreview, cycleTheme, themeList }
}