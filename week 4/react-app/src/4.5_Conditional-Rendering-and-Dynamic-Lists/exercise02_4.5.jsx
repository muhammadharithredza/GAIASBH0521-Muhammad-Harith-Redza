// Exercise 2: Task Manager with Categories - add tasks with priority, category and due date, filter by status, priority and category, overdue warning, bulk select and delete, empty states
import { useState } from 'react'

function TaskManager() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('normal')
  const [category, setCategory] = useState('general')
  const [dueDate, setDueDate] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [selectedIds, setSelectedIds] = useState([])

  const today = new Date().toISOString().slice(0, 10) // "YYYY-MM-DD"

  const addTask = () => {
    if (input.trim() === '') return
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      priority,
      category,
      dueDate, // may be empty if no due date
    }
    setTasks([...tasks, newTask])
    setInput('')
    setPriority('normal')
    setCategory('general')
    setDueDate('')
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)))
  }

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id))
    } else {
      setSelectedIds([...selectedIds, id])
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchStatus =
      filterStatus === 'all' ? true : filterStatus === 'completed' ? task.completed : !task.completed
    const matchPriority = filterPriority === 'all' ? true : task.priority === filterPriority
    const matchCategory = filterCategory === 'all' ? true : task.category === filterCategory
    return matchStatus && matchPriority && matchCategory
  })

  // Bulk actions
  const selectAll = () => {
    setSelectedIds(filteredTasks.map((task) => task.id))
  }

  const clearSelection = () => {
    setSelectedIds([])
  }

  const deleteSelected = () => {
    setTasks(tasks.filter((task) => !selectedIds.includes(task.id)))
    setSelectedIds([])
  }

  const markSelectedComplete = () => {
    setTasks(tasks.map((task) => (selectedIds.includes(task.id) ? { ...task, completed: true } : task)))
    setSelectedIds([])
  }

  // A different empty message for each situation
  const getEmptyMessage = () => {
    if (tasks.length === 0) return 'No tasks yet. Add your first task above!'
    if (filterStatus === 'completed') return 'No completed tasks match these filters.'
    if (filterStatus === 'active') return 'No active tasks match these filters. Nice work!'
    return 'No tasks match the selected priority and category.'
  }

  const priorityColors = { low: 'green', normal: 'black', high: 'red' }

  return (
    <div>
      <h2>Task Manager</h2>
      <div>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Enter task..."
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="general">General</option>
          <option value="work">Work</option>
          <option value="home">Home</option>
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div style={{ marginTop: '1em' }}>
        <strong>Filter: </strong>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="active">Active</option>
        </select>
        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="all">All Priorities</option>
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="general">General</option>
          <option value="work">Work</option>
          <option value="home">Home</option>
        </select>
      </div>

      {filteredTasks.length > 0 && (
        <div style={{ marginTop: '1em' }}>
          <button onClick={selectAll}>Select All</button>
          <button onClick={clearSelection}>Clear Selection</button>
          {selectedIds.length > 0 && (
            <>
              <button onClick={markSelectedComplete}>Mark Selected Complete</button>
              <button onClick={deleteSelected}>Delete Selected ({selectedIds.length})</button>
            </>
          )}
        </div>
      )}

      {filteredTasks.length === 0 ? (
        <p>{getEmptyMessage()}</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filteredTasks.map((task) => {
            const isOverdue = !task.completed && task.dueDate !== '' && task.dueDate < today
            return (
              <li
                key={task.id}
                style={{
                  padding: '6px',
                  margin: '4px 0',
                  border: '1px solid #ddd',
                  backgroundColor: isOverdue ? '#fdecea' : 'white',
                }}
              >
                <input
                  type="checkbox"
                  title="Select for bulk actions"
                  checked={selectedIds.includes(task.id)}
                  onChange={() => toggleSelect(task.id)}
                />
                <span
                  onClick={() => toggleComplete(task.id)}
                  style={{
                    cursor: 'pointer',
                    textDecoration: task.completed ? 'line-through' : 'none',
                  }}
                  title="Click to mark complete"
                >
                  <strong>{task.text}</strong>
                </span>{' '}
                | <em style={{ color: priorityColors[task.priority] }}>{task.priority.toUpperCase()}</em> |{' '}
                <span>{task.category}</span>
                {task.dueDate && <> | Due: {task.dueDate}</>}
                {isOverdue && <strong style={{ color: 'red' }}> (Overdue!)</strong>}
                {task.completed && <span> ✅</span>}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default TaskManager
