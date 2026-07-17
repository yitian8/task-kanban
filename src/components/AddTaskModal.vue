<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="modal-overlay" @click.self="onClose">
        <Transition name="scale">
          <div v-if="visible" class="modal-content">
            <div class="modal-header">
              <h2 class="modal-title">新增任务</h2>
              <button class="close-btn" @click="onClose">✕</button>
            </div>
            <form class="modal-body" @submit.prevent="onSubmit">
              <div class="form-group">
                <div class="floating-label" :class="{ active: form.title }">
                  <input id="task-title" v-model="form.title" type="text" class="form-input" required
                    autocomplete="off" />
                  <label for="task-title">任务标题 *</label>
                </div>
              </div>
              <div class="form-group">
                <div class="floating-label" :class="{ active: form.description }">
                  <textarea id="task-desc" v-model="form.description" class="form-input form-textarea" rows="3"
                    autocomplete="off"></textarea>
                  <label for="task-desc">任务描述</label>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group flex-1">
                  <div class="floating-label" :class="{ active: form.category }">
                    <input id="task-category" v-model="form.category" type="text" class="form-input" list="categories"
                      autocomplete="off" />
                    <label for="task-category">分类</label>
                    <datalist id="categories">
                      <option v-for="cat in existingCategories" :key="cat" :value="cat" />
                    </datalist>
                  </div>
                </div>
                <div class="form-group">
                  <select v-model="form.columnId" class="form-select">
                    <option v-for="col in columns" :key="col.id" :value="col.id">{{ col.title }}</option>
                  </select>
                </div>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="onClose">取消</button>
                <button type="submit" class="btn btn-primary" :disabled="!form.title.trim()">添加任务</button>
              </div>
            </form>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  columns: { type: Array, required: true },
  existingCategories: { type: Array, default: () => [] }
})

const emit = defineEmits(['submit', 'close'])

const form = reactive({
  title: '',
  description: '',
  category: '',
  columnId: 'todo'
})

watch(() => props.visible, (val) => {
  if (val) {
    form.title = ''
    form.description = ''
    form.category = ''
    form.columnId = 'todo'
  }
})

function onSubmit() {
  if (!form.title.trim()) return
  emit('submit', { ...form })
}

function onClose() {
  emit('close')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
  padding: var(--spacing-md);
  backdrop-filter: blur(4px);
}

.modal-content {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  width: 100%;
  max-width: 480px;
  box-shadow: var(--shadow-xl);
  overflow: hidden;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-lg) var(--spacing-lg) 0;
}

.modal-title {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text);
}

.close-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  color: var(--color-text-muted);
  font-size: 18px;
  transition: all var(--transition-fast);
}

.close-btn:hover {
  background: var(--color-surface-hover);
  color: var(--color-text);
}

.modal-body {
  padding: var(--spacing-lg);
}

.form-group {
  margin-bottom: var(--spacing-md);
  position: relative;
}

.form-row {
  display: flex;
  gap: var(--spacing-md);
}

.flex-1 {
  flex: 1;
}

.floating-label {
  position: relative;
}

.floating-label label {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  pointer-events: none;
  transition: all var(--transition-fast);
  background: var(--color-surface);
  padding: 0 4px;
}

.floating-label.active label,
.floating-label .form-input:focus + label {
  top: 0;
  font-size: var(--text-xs);
  color: var(--color-primary);
}

.form-textarea + label {
  top: 16px;
  transform: none;
}

.floating-label.active .form-textarea + label,
.form-textarea:focus + label {
  top: -6px;
}

.form-input {
  width: 100%;
  padding: 12px 14px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-sm);
  transition: border-color var(--transition-fast);
}

.form-input:focus {
  border-color: var(--color-primary);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-select {
  padding: 12px 14px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: var(--text-sm);
  min-width: 120px;
  cursor: pointer;
  transition: border-color var(--transition-fast);
}

.form-select:focus {
  border-color: var(--color-primary);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-lg);
}

.btn {
  padding: 10px 24px;
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: all var(--transition-fast);
}

.btn-primary {
  background: var(--color-primary);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.btn-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-secondary {
  background: var(--color-surface-hover);
  color: var(--color-text-secondary);
}

.btn-secondary:hover {
  background: var(--color-border);
}
</style>