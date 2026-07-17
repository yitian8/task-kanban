<template>
  <div class="kanban-column" :class="{ 'drag-over': isDragOver }" @dragover.prevent="onDragOver"
    @dragleave="onDragLeave" @drop="onDrop">
    <div class="column-header">
      <div class="column-title-row">
        <span class="column-dot" :style="{ background: column.color }"></span>
        <h2 class="column-title">{{ column.title }}</h2>
        <span class="column-count">{{ taskList.length }}</span>
      </div>
    </div>
    <div class="column-body">
      <TransitionGroup name="list" tag="div" class="task-list">
        <TaskCard v-for="task in taskList" :key="task.id" :task="task" @toggle="onToggle" @remove="onRemove" />
      </TransitionGroup>
      <EmptyState v-if="taskList.length === 0 && !isDragOver" :icon="emptyConfig.icon" :title="emptyConfig.title"
        :hint="emptyConfig.hint" :actionText="column.id === 'todo' ? '新增任务' : ''"
        :actionIcon="column.id === 'todo' ? '➕' : ''" @action="$emit('add-task')" />
      <div v-if="taskList.length === 0 && isDragOver" class="drop-zone">
        <span>释放以移动任务</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TaskCard from './TaskCard.vue'
import EmptyState from './EmptyState.vue'

const props = defineProps({
  column: { type: Object, required: true },
  taskList: { type: Array, required: true }
})

const emit = defineEmits(['move', 'toggle', 'remove', 'add-task'])

const isDragOver = ref(false)

const emptyConfig = computed(() => {
  const configs = {
    todo: { icon: '📝', title: '暂无待办', hint: '点击新增或拖拽任务到此处' },
    doing: { icon: '⚡', title: '暂无进行中', hint: '拖拽待办任务到此处开始' },
    done: { icon: '🎉', title: '暂无已完成', hint: '完成任务后会出现在这里' }
  }
  return configs[props.column.id] || configs.todo
})

let dragCounter = 0

function onDragOver(e) {
  isDragOver.value = true
}

function onDragLeave() {
  dragCounter++
  setTimeout(() => {
    dragCounter--
    if (dragCounter === 0) isDragOver.value = false
  }, 50)
}

function onDrop(e) {
  isDragOver.value = false
  dragCounter = 0
  const taskId = e.dataTransfer.getData('text/plain')
  if (taskId) {
    emit('move', taskId, props.column.id)
  }
}

function onToggle(id, flag) {
  emit('toggle', id, flag)
}

function onRemove(id) {
  emit('remove', id)
}
</script>

<style scoped>
.kanban-column {
  flex: 1;
  min-width: 280px;
  max-width: 420px;
  background: var(--color-surface-hover);
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  transition: all var(--transition-base);
  overflow: hidden;
}

.kanban-column.drag-over {
  background: rgba(99, 102, 241, 0.08);
  box-shadow: inset 0 0 0 2px var(--color-primary);
}

.column-header {
  padding: var(--spacing-md) var(--spacing-md) var(--spacing-sm);
}

.column-title-row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.column-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.column-title {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-text);
  flex: 1;
}

.column-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
}

.column-body {
  flex: 1;
  padding: 0 var(--spacing-sm) var(--spacing-sm);
  overflow-y: auto;
  min-height: 120px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.drop-zone {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
  border: 2px dashed var(--color-primary);
  border-radius: var(--radius-md);
  color: var(--color-primary);
  font-size: var(--text-sm);
  font-weight: 500;
  animation: fadeIn 0.2s ease;
}
</style>