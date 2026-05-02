import { useState } from "react";

export default function useTasks(){
    const [tasks, setTasks] = useState([])

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    }

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ])
  }

  const deleteTask = (taskIndex) => {
    setTasks((previousTasks) =>
      previousTasks.filter(
        (_, index) => index !== taskIndex
      )
    )
  }

  const toggleTaskCompletion = (taskIndex) => {
    setTasks((previousTasks) =>
      previousTasks.map((task, index) =>
        index === taskIndex
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    )
  }

  const moveTask = (currentIndex, direction) => {
    setTasks((previousTasks) => {
      const updatedTasks = [...previousTasks]

      const targetIndex =
        direction === 'up'
          ? currentIndex - 1
          : currentIndex + 1

      if (
        targetIndex < 0 ||
        targetIndex >= updatedTasks.length
      ) {
        return previousTasks
      }

      ;[
        updatedTasks[currentIndex],
        updatedTasks[targetIndex]
      ] = [
        updatedTasks[targetIndex],
        updatedTasks[currentIndex]
      ]

      return updatedTasks
    })
  }
  return {
    tasks,
    addTask,
    deleteTask,
    toggleTaskCompletion,
    moveTask
  }
}