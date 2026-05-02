import Header from "./components/Header/Header"

import TaskInput from "./components/TaskInput/TaskInput"

import TaskList from "./components/TaskList/TaskList"

import useTasks from "./hooks/useTasks"

function App() {
  
  const {
    tasks,
    addTask,
    deleteTask,
    toggleTaskCompletion,
    moveTask
  } = useTasks()

  return (
    <>
      <Header/>

      <TaskInput onAddTask={addTask} />

      <TaskList
        tasks={tasks}
        onToggleTask={toggleTaskCompletion}
        onDeleteTask={deleteTask}
        onMoveTask={moveTask}
      />
    </>
  )
}

export default App