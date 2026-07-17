<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <div class="navbar-left">
        <span class="logo">📋</span>
        <h1 class="app-title">任务看板</h1>
        <div class="stats">
          <span class="stat-item">
            <span class="stat-num">{{ totalTasks }}</span>
            <span class="stat-label">任务</span>
          </span>
          <span class="stat-divider">/</span>
          <span class="stat-item done">
            <span class="stat-num">{{ completedTasks }}</span>
            <span class="stat-label">完成</span>
          </span>
        </div>
      </div>
      <div class="navbar-right">
        <ThemeSelector />
        <button class="btn-icon add-btn" @click="$emit('add-task')" title="新增任务">
          <span class="btn-icon-text">＋</span>
        </button>
        <button class="btn-icon reset-btn" @click="onReset" title="重置看板">
          🔄
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import ThemeSelector from './ThemeSelector.vue'

defineProps({
  totalTasks: { type: Number, default: 0 },
  completedTasks: { type: Number, default: 0 }
})

const emit = defineEmits(['add-task', 'reset'])

function onReset() {
  if (confirm('确定要重置看板吗？所有任务将被清空。')) {
    emit('reset')
  }
}
</script>

<style scoped>
.navbar {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-sm) var(--spacing-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.logo {
  font-size: 28px;
}

.app-title {
  font-size: var(--text-xl);
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
}

.stats {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-left: var(--spacing-sm);
  padding: 4px 12px;
  background: var(--color-surface-hover);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.stat-num {
  font-weight: 700;
  color: var(--color-text);
}

.stat-label {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

.stat-item.done .stat-num {
  color: var(--color-done);
}

.stat-divider {
  color: var(--color-text-muted);
  margin: 0 2px;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.btn-icon {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  transition: all var(--transition-fast);
  font-size: 18px;
}

.btn-icon:hover {
  background: var(--color-surface-hover);
  transform: scale(1.05);
}

.add-btn {
  background: var(--color-primary);
  color: white;
  font-size: 22px;
  width: 42px;
  height: 42px;
}

.add-btn:hover {
  background: var(--color-primary-dark);
  box-shadow: var(--shadow-md);
}

.btn-icon-text {
  line-height: 1;
  font-weight: 300;
}

.reset-btn:hover {
  background: rgba(239, 68, 68, 0.1);
}

@media (max-width: 640px) {
  .app-title {
    font-size: var(--text-lg);
  }
  .stats {
    display: none;
  }
}
</style>