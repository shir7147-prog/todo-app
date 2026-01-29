import TodoItem from './TodoItem'

function TodoList({ tasks, onToggleTask, onEditTask, onDeleteTask }) {
  return (
    <ul className="todo-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={() => onToggleTask(task.id)}
          onEdit={(newText) => onEditTask(task.id, newText)}
          onDelete={() => onDeleteTask(task.id)}
        />
      ))}
    </ul>
  )
}

export default TodoList