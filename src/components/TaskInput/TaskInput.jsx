import { useState } from "react";

export default function TaskInput({ onAddTask }) {
  const [taskText, setTaskText] = useState('')

  const handleSubmit = () => {
    const trimmedText = taskText.trim()

    if (!trimmedText) return

    onAddTask(trimmedText)
    setTaskText('')
  }

  return (
    <div className='task-input-container'>
      <input
        className='task-input'
        type='text'
        placeholder='Añadir tarea'
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        onKeyDown={(e) =>
          e.key === 'Enter' && handleSubmit()
        }
      />

      <button
        className='btn-add'
        onClick={handleSubmit}
      >
        Agregar
      </button>
    </div>
  )
}
