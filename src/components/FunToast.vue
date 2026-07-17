<template>
  <Teleport to="body">
    <div class="toast-container">
      <TransitionGroup name="slide-right">
        <div v-for="toast in allToasts" :key="toast.id" class="toast" :class="toast.type"
          @mouseenter="pauseTimer(toast)" @mouseleave="resumeTimer(toast)">
          <span class="toast-message">{{ toast.message }}</span>
          <button class="toast-close" @click="remove(toast.id)">✕</button>
          <div class="toast-progress" :style="{ animationDuration: toast.duration + 'ms' }"></div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToast } from '../composables/useToast'

const { allToasts, remove } = useToast()

const timers = new Map()

function pauseTimer(toast) {
  const bar = document.querySelector(`.toast[data-id="${toast.id}"] .toast-progress`)
  if (bar) bar.style.animationPlayState = 'paused'
}

function resumeTimer(toast) {
  const bar = document.querySelector(`.toast[data-id="${toast.id}"] .toast-progress`)
  if (bar) bar.style.animationPlayState = 'running'
}
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: var(--spacing-lg);
  right: var(--spacing-lg);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  pointer-events: none;
}

.toast {
  background: var(--color-surface);
  border-radius: var(--radius-md);
  padding: var(--spacing-md) var(--spacing-lg);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  min-width: 260px;
  max-width: 400px;
  position: relative;
  overflow: hidden;
  pointer-events: auto;
  border-left: 4px solid var(--color-primary);
  animation: slideInRight 0.3s ease;
}

.toast.success {
  border-left-color: var(--color-success);
}

.toast.error {
  border-left-color: var(--color-urgent);
}

.toast-message {
  flex: 1;
  font-size: var(--text-sm);
  color: var(--color-text);
  font-weight: 500;
}

.toast-close {
  color: var(--color-text-muted);
  font-size: 14px;
  padding: 2px;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.toast-close:hover {
  color: var(--color-text);
  background: var(--color-surface-hover);
}

.toast-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--color-primary);
  border-radius: 0 0 0 var(--radius-md);
  animation: toastProgress linear forwards;
}

.toast.success .toast-progress {
  background: var(--color-success);
}

.toast.error .toast-progress {
  background: var(--color-urgent);
}
</style>