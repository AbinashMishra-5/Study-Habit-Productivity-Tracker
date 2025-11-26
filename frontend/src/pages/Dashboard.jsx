import { useEffect, useState } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks'
import './Dashboard.css'

const sampleTasks = [
  { id: 's1', title: 'Read chapter 4', description: 'Read about spaced repetition', estimatedMinutes: 30, deadline: '2025-11-30', completed: false, priority: 'medium' },
  { id: 's2', title: 'Practice problems', description: 'Do 10 practice problems', estimatedMinutes: 45, deadline: '2025-12-01', completed: false, priority: 'high' },
  { id: 's3', title: 'Pomodoro session', description: '2 x 25 minute sessions', estimatedMinutes: 50, deadline: '', completed: false, priority: 'low' },
]

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [usingSample, setUsingSample] = useState(false)

  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    setError(null)
    setLoading(true)
    try {
      const data = await getTasks()
      const list = Array.isArray(data) ? data : data.tasks || []
      setTasks(list)
      setUsingSample(false)
    } catch (err) {
      console.warn('Backend unavailable, using local storage', err)
      // Load from localStorage or use sample data
      const stored = localStorage.getItem('tasks')
      if (stored) {
        setTasks(JSON.parse(stored))
      } else {
        setTasks(sampleTasks)
        localStorage.setItem('tasks', JSON.stringify(sampleTasks))
      }
      setUsingSample(true)
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  const useSampleData = () => {
    setTasks(sampleTasks)
    setError(null)
    setUsingSample(true)
  }

  const handleCreateTask = async (taskData) => {
    const newTask = {
      ...taskData,
      _id: Date.now().toString(),
      id: Date.now().toString(),
      completed: false
    }
    
    try {
      await createTask(taskData)
      await loadTasks()
      setShowForm(false)
    } catch (err) {
      console.warn('Backend unavailable, saving locally', err)
      // Save to localStorage when backend is down
      const updatedTasks = [...tasks, newTask]
      setTasks(updatedTasks)
      localStorage.setItem('tasks', JSON.stringify(updatedTasks))
      setUsingSample(true)
      setShowForm(false)
    }
  }

  const handleUpdateTask = async (id, taskData) => {
    try {
      await updateTask(id, taskData)
      await loadTasks()
      setEditingTask(null)
      setShowForm(false)
    } catch (err) {
      console.warn('Backend unavailable, updating locally', err)
      // Update localStorage when backend is down
      const updatedTasks = tasks.map(t => 
        (t._id === id || t.id === id) ? { ...t, ...taskData } : t
      )
      setTasks(updatedTasks)
      localStorage.setItem('tasks', JSON.stringify(updatedTasks))
      setUsingSample(true)
      setEditingTask(null)
      setShowForm(false)
    }
  }

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id)
      await loadTasks()
    } catch (err) {
      console.warn('Backend unavailable, deleting locally', err)
      // Delete from localStorage when backend is down
      const updatedTasks = tasks.filter(t => t._id !== id && t.id !== id)
      setTasks(updatedTasks)
      localStorage.setItem('tasks', JSON.stringify(updatedTasks))
      setUsingSample(true)
    }
  }

  const startEdit = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const cancelForm = () => {
    setShowForm(false)
    setEditingTask(null)
  }

  const completedCount = tasks.filter(t => t.completed).length
  const totalMinutes = tasks.reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0)

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Study Dashboard</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Add Task
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <p className="stat-number">{tasks.length}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{completedCount}</p>
        </div>
        <div className="stat-card">
          <h3>Total Minutes</h3>
          <p className="stat-number">{totalMinutes}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{tasks.length - completedCount}</p>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={cancelForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <TaskForm 
              task={editingTask}
              onSubmit={editingTask ? 
                (data) => handleUpdateTask(editingTask._id || editingTask.id, data) : 
                handleCreateTask
              }
              onCancel={cancelForm}
            />
          </div>
        </div>
      )}

      <div className="tasks-section">
        <h2>Your Tasks</h2>

        {loading && <div className="loading">Loading tasks...</div>}

        {!loading && tasks.length === 0 && (
          <div className="empty-state">
            <p>No tasks yet!</p>
            <p>Click "Add Task" to create your first task</p>
          </div>
        )}

        <div className="tasks-grid">
          {tasks.map(task => (
            <TaskCard
              key={task._id || task.id}
              task={task}
              onEdit={() => startEdit(task)}
              onDelete={() => handleDeleteTask(task._id || task.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}