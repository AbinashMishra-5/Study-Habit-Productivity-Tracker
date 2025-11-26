import './TaskCard.css'

export default function TaskCard({ task = {}, onEdit, onDelete }) {
  const { 
    title = 'Untitled', 
    description = '', 
    estimatedMinutes = 0, 
    deadline = '',
    completed = false,
    priority = 'medium'
  } = task

  const getPriorityColor = () => {
    if (priority === 'high') return 'priority-high'
    if (priority === 'low') return 'priority-low'
    return 'priority-medium'
  }

  return (
    <div className={`task-card ${completed ? 'completed' : ''}`}>
      <div className={`priority-indicator ${getPriorityColor()}`}></div>
      
      <div className="task-content">
        <h3 className="task-title">{title}</h3>
        {description && <p className="task-description">{description}</p>}
        
        <div className="task-meta">
          <span className="task-time">⏱️ {estimatedMinutes}m</span>
          {deadline && <span className="task-deadline">📅 {deadline}</span>}
          {completed && <span className="task-badge completed-badge">✓ Done</span>}
        </div>
      </div>

      <div className="task-actions">
        <button className="btn-edit" onClick={onEdit} title="Edit task">
          ✏️
        </button>
        <button className="btn-delete" onClick={onDelete} title="Delete task">
          🗑️
        </button>
      </div>
    </div>
  )
}
