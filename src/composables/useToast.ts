import { ref, computed } from 'vue'

const toasts = ref([])
let nextId = 0

export function useToast() {
  function show(message, type = 'success', duration = 3000) {
    const id = nextId++
    toasts.value.push({ id, message, type, duration })
    return id
  }

  function success(message, duration = 3000) {
    return show(message, 'success', duration)
  }

  function error(message, duration = 4000) {
    return show(message, 'error', duration)
  }

  function remove(id) {
    const index = toasts.value.findIndex(t => t.id === id)
    if (index > -1) toasts.value.splice(index, 1)
  }

  function clear() {
    toasts.value.splice(0)
  }

  const allToasts = computed(() => toasts.value)

  return { show, success, error, remove, clear, allToasts }
}