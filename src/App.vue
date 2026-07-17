<template>
  <div class="app">
    <NavBar :totalTasks="totalTasks" :completedTasks="completedTasks" @add-task="showModal = true" @reset="onReset" />
    <main class="kanban-board">
      <KanbanColumn v-for="col in columns" :key="col.id" :column="col" :taskList="getTasksByColumn(col.id).value"
        @move="onMove" @toggle="onToggle" @remove="onRemove" @add-task="showModal = true" />
    </main>
    <AddTaskModal :visible="showModal" :columns="columns" :existingCategories="existingCategories"
      @submit="onAddTask" @close="showModal = false" />
    <FunToast />
    <Celebration :visible="showCelebration" effect="confetti" :duration="2500" @complete="showCelebration = false" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import KanbanColumn from './components/KanbanColumn.vue'
import AddTaskModal from './components/AddTaskModal.vue'
import FunToast from './components/FunToast.vue'
import Celebration from './components/Celebration.vue'
import { useKanban } from './composables/useKanban'
import { useToast } from './composables/useToast'
import { getRandomMessage } from './config/toastMessages'

const {
  columns,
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
} = useKanban()

const { success } = useToast()

const showModal = ref(false)
const showCelebration = ref(false)

function onAddTask(task) {
  addTask(task)
  showModal.value = false
  success(getRandomMessage('add'))
}

function onRemove(id) {
  removeTask(id)
  success(getRandomMessage('remove'))
}

function onMove(taskId, columnId) {
  const task = getTasksByColumn(columnId)
  const wasNotDone = !getTasksByColumn('done').value.some(t => t.id === taskId)
  moveTask(taskId, columnId)

  if (columnId === 'done' && wasNotDone) {
    success(getRandomMessage('done'))
    showCelebration.value = true
  } else {
    success(getRandomMessage('move'))
  }
}

function onToggle(id, flag) {
  if (flag === 'star') {
    toggleStar(id)
    const task = getTasksByColumn('todo').value.concat(
      getTasksByColumn('doing').value,
      getTasksByColumn('done').value
    ).find(t => t.id === id)
    success(getRandomMessage(task?.starred ? 'star' : 'unstar'))
  } else if (flag === 'urgent') {
    toggleUrgent(id)
    const task = getTasksByColumn('todo').value.concat(
      getTasksByColumn('doing').value,
      getTasksByColumn('done').value
    ).find(t => t.id === id)
    success(getRandomMessage(task?.urgent ? 'urgent' : 'unurgent'))
  }
}

function onReset() {
  resetBoard()
  success(getRandomMessage('reset'))
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.kanban-board {
  flex: 1;
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
  align-items: flex-start;
}

@media (max-width: 768px) {
  .kanban-board {
    flex-direction: column;
    padding: var(--spacing-md);
  }
}
</style>