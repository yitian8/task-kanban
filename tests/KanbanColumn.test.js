import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KanbanColumn from '../src/components/KanbanColumn.vue'

const todoColumn = { id: 'todo', title: '待办', color: '#6366f1' }
const doingColumn = { id: 'doing', title: '进行中', color: '#f59e0b' }

const mockTasks = [
  { id: '1', title: '任务1', columnId: 'todo', starred: false, urgent: false, createdAt: Date.now() },
  { id: '2', title: '任务2', columnId: 'todo', starred: true, urgent: false, createdAt: Date.now() }
]

describe('KanbanColumn', () => {
  it('renders column title', () => {
    const wrapper = mount(KanbanColumn, { props: { column: todoColumn, taskList: mockTasks } })
    expect(wrapper.text()).toContain('待办')
  })

  it('shows task count', () => {
    const wrapper = mount(KanbanColumn, { props: { column: todoColumn, taskList: mockTasks } })
    expect(wrapper.find('.column-count').text()).toBe('2')
  })

  it('shows empty state when no tasks', () => {
    const wrapper = mount(KanbanColumn, { props: { column: doingColumn, taskList: [] } })
    expect(wrapper.findComponent({ name: 'EmptyState' }).exists()).toBe(true)
  })

  it('emits move event on drop', async () => {
    const wrapper = mount(KanbanColumn, { props: { column: doingColumn, taskList: [] } })
    const dropZone = wrapper.find('.kanban-column')
    await dropZone.trigger('drop', { dataTransfer: { getData: () => '1' } })
    expect(wrapper.emitted('move')).toBeTruthy()
    expect(wrapper.emitted('move')[0]).toEqual(['1', 'doing'])
  })

  it('renders task cards', () => {
    const wrapper = mount(KanbanColumn, { props: { column: todoColumn, taskList: mockTasks } })
    expect(wrapper.findAllComponents({ name: 'TaskCard' })).toHaveLength(2)
  })
})