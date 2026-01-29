import { useState } from 'react'

function TodoItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)

  const handleEdit = () => {
    if (isEditing) {
      onEdit(editText)
    }
    setIsEditing(!isEditing)
  }

  const handleCancel = () => {
    setEditText(task.text)
    setIsEditing(false)
  }

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
        className="todo-checkbox"
      />
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          className="todo-edit-input"
        />
      ) : (
        <span className="todo-text">{task.text}</span>
      )}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button onClick={handleEdit} className="save-button">Save</button>
            <button onClick={handleCancel} className="cancel-button">Cancel</button>
          </>
        ) : (
          <>
            <button onClick={() => setIsEditing(true)} className="edit-button">Edit</button>
            <button onClick={onDelete} className="delete-button">Delete</button>
          </>
        )}
      </div>
    </li>
  )
}

export default TodoItem