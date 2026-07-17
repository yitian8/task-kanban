<template>
  <div class="task-card" :class="{ starred: task.starred, urgent: task.urgent }" draggable="true"
    @dragstart="onDragStart" @dragend="onDragEnd">
    <div class="card-header">
      <span v-if="task.category" class="category-tag">{{ task.category }}</span>
      <div class="card-actions">
        <button class="icon-btn star-btn" :class="{ active: task.starred }" @click="$emit('toggle', task.id, 'star')"
          :title="task.starred ? '取消星标' : '添加星标'">
          {{ task.starred ? '⭐' : '☆' }}
        </button>
        <button class="icon-btn urgent-btn" :class="{ active: task.urgent }"
          @click="$emit('toggle', task.id, 'urgent')" :title="task.urgent ? '取消紧急' : '标记紧急'">
          🔴
        </button>
        <button class="icon-btn delete-btn" @click="$emit('remove', task.id)" title="删除任务">✕</button>
      </div>
    </div>
    <h3 class="card-title">{{ task.title }}</h3>
    <p v-if="task.description" class="card-desc">{{ task.description }}</p>
    <div class="card-footer">
      <span class="card-time">{{ relativeTime }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatRelativeTime } from '../utils/timeFormat'

const props = defineProps({
  task: { type: Object, required: true }
})

defineEmits(['toggle', 'remove'])

const relativeTime = computed(() => formatRelativeTime(props.task.createdAt))

function onDragStart(e) {
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', props.task.id)
  e.target.classList.add('dragging')
}

function onDragEnd(e) {
  e.target.classList.remove('dragging')
}
</script>

<style scoped>
.task-card {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--spacing-md);
  box-shadow: var(--shadow-sm);
  border: 2px solid transparent;
  cursor: grab;
  transition: all var(--transition-base);
  animation: fadeInUp 0.3s ease;
}

.task-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.task-card:active {
  cursor: grabbing;
}

.task-card.dragging {
  opacity: 0.5;
  transform: rotate(2deg);
}

.task-card.starred {
  border-color: var(--color-star);
  background: linear-gradient(135deg, var(--color-surface) 95%, rgba(245, 158, 11, 0.1) 100%);
}

.task-card.urgent {
  border-color: var(--color-urgent);
  background: linear-gradient(135deg, var(--color-surface) 95%, rgba(239, 68, 68, 0.08) 100%);
}

.task-card.starred.urgent {
  border-image: linear-gradient(135deg, var(--color-star), var(--color-urgent)) 1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-sm);
}

.category-tag {
  display: inline-block;
  padding: 2px 10px;
  background: var(--color-primary);
  color: white;
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 500;
}

.card-actions {
  display: flex;
  gap: 2px;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.task-card:hover .card-actions {
  opacity: 1;
}

.icon-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  font-size: 14px;
  transition: all var(--transition-fast);
}

.icon-btn:hover {
  background: var(--color-surface-hover);
}

.star-btn.active {
  animation: bounceIn 0.3s ease;
}

.urgent-btn {
  font-size: 10px;
}

.urgent-btn.active {
  animation: pulse 1s infinite;
}

.delete-btn {
  color: var(--color-text-muted);
}

.delete-btn:hover {
  color: var(--color-urgent);
  background: rgba(239, 68, 68, 0.1);
}

.card-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--spacing-xs);
  line-height: 1.4;
}

.card-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-sm);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-time {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}
</style>