import { describe, it, expect, beforeEach } from 'vitest'
import { loadState, saveState } from '../src/utils/storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('loadState returns null when no data', () => {
    expect(loadState()).toBeNull()
  })

  it('saveState and loadState round-trip', () => {
    const tasks = [{ id: '1', title: 'Test', columnId: 'todo', starred: false, urgent: false, createdAt: Date.now() }]
    saveState(tasks)
    expect(loadState()).toEqual(tasks)
  })

  it('loadState returns null for invalid JSON', () => {
    localStorage.setItem('kanban-tasks', 'not-json')
    expect(loadState()).toBeNull()
  })

  it('loadState returns null for non-array JSON', () => {
    localStorage.setItem('kanban-tasks', JSON.stringify({ foo: 'bar' }))
    expect(loadState()).toBeNull()
  })

  it('each task gets unique id', () => {
    const tasks = [
      { id: 'abc1', title: 'A', columnId: 'todo', starred: false, urgent: false, createdAt: 1 },
      { id: 'abc2', title: 'B', columnId: 'todo', starred: false, urgent: false, createdAt: 2 }
    ]
    saveState(tasks)
    const loaded = loadState()
    expect(loaded[0].id).not.toBe(loaded[1].id)
  })
})