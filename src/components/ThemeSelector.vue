<template>
  <div class="theme-selector">
    <button class="theme-trigger" @click="showDropdown = !showDropdown" title="切换主题">
      {{ currentThemeIcon }}
    </button>
    <Transition name="slide-up">
      <div v-if="showDropdown" class="theme-dropdown">
        <div v-for="theme in themeList" :key="theme.name" class="theme-option"
          :class="{ active: currentTheme === theme.name }" @click="selectTheme(theme.name)"
          @mouseenter="previewTheme(theme.name)" @mouseleave="cancelPreview">
          <div class="theme-preview" :style="{ background: theme.preview.bg }">
            <div class="preview-bar" :style="{ background: theme.preview.primary }"></div>
            <div class="preview-surface" :style="{ background: theme.preview.surface }">
              <div class="preview-line" :style="{ background: theme.preview.text, opacity: 0.3 }"></div>
              <div class="preview-line short" :style="{ background: theme.preview.text, opacity: 0.15 }"></div>
            </div>
          </div>
          <span class="theme-label">{{ theme.icon }} {{ theme.label }}</span>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTheme } from '../composables/useTheme'

const { currentTheme, setTheme, previewTheme, cancelPreview, themeList } = useTheme()
const showDropdown = ref(false)

const currentThemeIcon = computed(() => {
  const t = themeList.find(t => t.name === currentTheme.value)
  return t ? t.icon : '☀️'
})

function selectTheme(name) {
  setTheme(name)
  showDropdown.value = false
}
</script>

<style scoped>
.theme-selector {
  position: relative;
}

.theme-trigger {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  font-size: 20px;
  transition: all var(--transition-fast);
  background: var(--color-surface-hover);
}

.theme-trigger:hover {
  background: var(--color-border);
  transform: scale(1.05);
}

.theme-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-xl);
  padding: var(--spacing-sm);
  z-index: var(--z-dropdown);
  min-width: 180px;
  border: 1px solid var(--color-border);
}

.theme-option {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.theme-option:hover {
  background: var(--color-surface-hover);
}

.theme-option.active {
  background: var(--color-primary);
  color: white;
}

.theme-preview {
  width: 40px;
  height: 32px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.preview-bar {
  height: 8px;
  width: 100%;
}

.preview-surface {
  flex: 1;
  padding: 3px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
}

.preview-line {
  height: 2px;
  width: 80%;
  border-radius: 1px;
}

.preview-line.short {
  width: 50%;
}

.theme-label {
  font-size: var(--text-sm);
  font-weight: 500;
}
</style>