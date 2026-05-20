import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE = '/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTaskTitle, setNewTaskTitle] = useState('')

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${API_BASE}/tasks`)
      setTasks(res.data)
    } catch (err) {
      console.error('Failed to fetch tasks:', err)
    }
  }

  const addTask = async () => {
    if (!newTaskTitle.trim()) return
    try {
      await axios.post(`${API_BASE}/tasks`, {
        title: newTaskTitle.trim(),
        description: ''
      })
      setNewTaskTitle('')
      fetchTasks()
    } catch (err) {
      console.error('Failed to add task:', err)
    }
  }

  const toggleComplete = async (task) => {
    try {
      await axios.put(`${API_BASE}/tasks/${task.id}`, {
        ...task,
        completed: !task.completed
      })
      fetchTasks()
    } catch (err) {
      console.error('Failed to update task:', err)
    }
  }

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`)
      fetchTasks()
    } catch (err) {
      console.error('Failed to delete task:', err)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <div className="container">
      <div className="app">
        <h1>我的待办</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="输入新任务..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="add-btn" onClick={addTask}>添加</button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">暂无任务，添加一个新任务吧！</div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-item">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task)}
                />
                <div className="task-content">
                  <div className={`task-title ${task.completed ? 'completed' : ''}`}>
                    {task.title}
                  </div>
                  {task.description && (
                    <div className="task-desc">{task.description}</div>
                  )}
                </div>
                <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                  删除
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
