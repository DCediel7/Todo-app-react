import TaskCard from "../TaskCard/TaskCard";

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onMoveTask
}) {
  const isEmpty = tasks.length === 0

  return (
    <section>
      <div className='task-section-header'>
        <h2 className='task-section-title'>
          Tareas
        </h2>

        <span className='task-count'>
          {tasks.length}
        </span>
      </div>

      <div className='task-list'>
        {isEmpty && (
          <div className='empty-state'>
            <p>No hay tareas aún</p>
          </div>
        )}

        {tasks.map((task, index) => (
          <TaskCard
            key={index}
            task={task}
            onToggleTask={() =>
              onToggleTask(index)
            }
            onDeleteTask={() =>
              onDeleteTask(index)
            }
            onMoveUp={() =>
              onMoveTask(index, 'up')
            }
            onMoveDown={() =>
              onMoveTask(index, 'down')
            }
          />
        ))}
      </div>
    </section>
  )
}