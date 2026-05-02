export default function TaskCard({
  task,
  onToggleTask,
  onDeleteTask,
  onMoveUp,
  onMoveDown
}) {
  const statusClass = task.completed
    ? 'completed'
    : 'pending'

  const statusText = task.completed
    ? 'Completada'
    : 'Pendiente'

  return (
    <div className={`task-card ${statusClass}`}>
      <p>{task.text}</p>

      <span className={`status ${statusClass}`}>
        {statusText}
      </span>

      <div className='task-actions'>
        <button
          className='btn-move'
          onClick={onMoveUp}
        >
          ⬆
        </button>

        <button
          className='btn-move'
          onClick={onMoveDown}
        >
          ⬇
        </button>

        <button
          className='btn-toggle'
          onClick={onToggleTask}
        >
          {task.completed
            ? 'Deshacer'
            : 'Completar'}
        </button>

        <button
          className='btn-delete'
          onClick={onDeleteTask}
        >
          Eliminar
        </button>
      </div>
    </div>
  )
}