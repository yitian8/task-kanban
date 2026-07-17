import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AddTaskModal from '../src/components/AddTaskModal.vue'

const columns = [
  { id: 'todo', title: '待办', color: '#6366f1' },
  { id: 'doing', title: '进行中', color: '#f59e0b' },
  { id: 'done', title: '已完成', color: '#22c55e' }
]

describe('AddTaskModal', () => {
  it('renders when visible', () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: true, columns, existingCategories: [] }
    })
    expect(wrapper.find('.modal-content').exists()).toBe(true)
  })

  it('does not render when not visible', () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: false, columns, existingCategories: [] }
    })
    expect(wrapper.find('.modal-content').exists()).toBe(false)
  })

  it('emits close when close button clicked', async () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: true, columns, existingCategories: [] }
    })
    await wrapper.find('.close-btn').trigger('click')
    expect(wrapper.emitted('close')).toBeTruthy()
  })

  it('emits submit with form data', async () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: true, columns, existingCategories: [] }
    })
    const titleInput = wrapper.find('#task-title')
    await titleInput.setValue('新任务')
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.emitted('submit')).toBeTruthy()
    expect(wrapper.emitted('submit')[0][0].title).toBe('新任务')
  })

  it('does not submit with empty title', async () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: true, columns, existingCategories: [] }
    })
    const titleInput = wrapper.find('#task-title')
    await titleInput.setValue('   ')
    const submitBtn = wrapper.find('.btn-primary')
    expect(submitBtn.attributes('disabled')).toBeDefined()
  })

  it('renders category datalist', () => {
    const wrapper = mount(AddTaskModal, {
      props: { visible: true, columns, existingCategories: ['开发', '测试'] }
    })
    const options = wrapper.findAll('datalist option')
    expect(options).toHaveLength(2)
  })
})