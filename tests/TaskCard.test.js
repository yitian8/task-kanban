import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import TaskCard from '../src/components/TaskCard.vue'

const mockTask = {
  id: 'test1',
  title: '测试任务',
  description: '这是一个测试',
  category: '开发',
  columnId: 'todo',
  starred: false,
  urgent: false,
  createdAt: Date.now()
}

describe('TaskCard', () => {
  it('renders task title', () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    expect(wrapper.text()).toContain('测试任务')
  })

  it('renders category tag', () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    expect(wrapper.text()).toContain('开发')
  })

  it('emits toggle event with star flag', async () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    const starBtn = wrapper.find('.star-btn')
    await starBtn.trigger('click')
    expect(wrapper.emitted('toggle')).toBeTruthy()
    expect(wrapper.emitted('toggle')[0]).toEqual(['test1', 'star'])
  })

  it('emits toggle event with urgent flag', async () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    const urgentBtn = wrapper.find('.urgent-btn')
    await urgentBtn.trigger('click')
    expect(wrapper.emitted('toggle')).toBeTruthy()
    expect(wrapper.emitted('toggle')[0]).toEqual(['test1', 'urgent'])
  })

  it('emits remove event', async () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    const deleteBtn = wrapper.find('.delete-btn')
    await deleteBtn.trigger('click')
    expect(wrapper.emitted('remove')).toBeTruthy()
    expect(wrapper.emitted('remove')[0]).toEqual(['test1'])
  })

  it('has draggable attribute', () => {
    const wrapper = mount(TaskCard, { props: { task: mockTask } })
    expect(wrapper.attributes('draggable')).toBe('true')
  })

  it('shows starred class when starred', () => {
    const wrapper = mount(TaskCard, { props: { task: { ...mockTask, starred: true } } })
    expect(wrapper.find('.task-card').classes()).toContain('starred')
  })

  it('shows urgent class when urgent', () => {
    const wrapper = mount(TaskCard, { props: { task: { ...mockTask, urgent: true } } })
    expect(wrapper.find('.task-card').classes()).toContain('urgent')
  })
})