import { ref, watch, computed } from 'vue'
import { loadState, saveState } from '../utils/storage'

const defaultColumns = [
  { id: 'todo', title: '待办', color: 'var(--color-todo)' },
  { id: 'doing', title: '进行中', color: 'var(--color-doing)' },
  { id: 'done', title: '已完成', color: 'var(--color-done)' }
]

const tasks = ref(loadState() || [])

watch(tasks, (val) => saveState(val), { deep: true })

export function useKanban() {
  const columns = ref(defaultColumns)

  function getTasksByColumn(columnId) {
    return computed(() => tasks.value.filter(t => t.columnId === columnId))
  }

  function addTask(task) {
    tasks.value.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      title: task.title,
      description: task.description || '',
      category: task.category || '',
      columnId: task.columnId || 'todo',
      starred: false,
      urgent: false,
      createdAt: Date.now()
    })
  }

  function removeTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index > -1) tasks.value.splice(index, 1)
  }

  function moveTask(taskId, columnId, index) {
    const task = tasks.value.find(t => t.id === taskId)
    if (!task) return
    task.columnId = columnId
    const currentIndex = tasks.value.indexOf(task)
    tasks.value.splice(currentIndex, 1)
    const columnTasks = tasks.value.filter(t => t.columnId === columnId)
    const insertAt = index !== undefined && index < columnTasks.length
      ? tasks.value.indexOf(columnTasks[index])
      : tasks.value.length
    tasks.value.splice(insertAt, 0, task)
  }

  function toggleStar(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.starred = !task.starred
  }

  function toggleUrgent(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.urgent = !task.urgent
  }

  function resetBoard() {
    tasks.value.splice(0)
  }

  const existingCategories = computed(() => {
    const cats = new Set(tasks.value.map(t => t.category).filter(Boolean))
    return [...cats]
  })

  const totalTasks = computed(() => tasks.value.length)
  const completedTasks = computed(() => tasks.value.filter(t => t.columnId === 'done').length)

  return {
    columns,
    tasks,
    getTasksByColumn,
    addTask,
    removeTask,
    moveTask,
    toggleStar,
    toggleUrgent,
    resetBoard,
    existingCategories,
    totalTasks,
    completedTasks
  }
}