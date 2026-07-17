export function loadState() {
  try {
    const data = localStorage.getItem('kanban-tasks')
    if (!data) return null
    const parsed = JSON.parse(data)
    if (!Array.isArray(parsed)) return null
    return parsed
  } catch {
    return null
  }
}

export function saveState(tasks) {
  try {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks))
  } catch {
    // storage full or unavailable, silently fail
  }
}