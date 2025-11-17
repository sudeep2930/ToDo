import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  clearCompleted,
} from './features/todo/todoSlice'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [filter, setFilter] = useState('all')
  const todos = useSelector((state) => state.todo.todos)
  const dispatch = useDispatch()

  const remaining = useMemo(
    () => todos.filter((todo) => !todo.isDone).length,
    [todos],
  )

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.isDone)
    if (filter === 'completed') return todos.filter((todo) => todo.isDone)
    return todos
  }, [filter, todos])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!task.trim()) return
    dispatch(addTodo(task))
    setTask('')
  }

  return (
    <div className="app">
      <header>
        <h1>ToDo </h1>
        <p>Track tasks, stay organized.</p>
      </header>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={task}
          placeholder="Add a new task..."
          onChange={(event) => setTask(event.target.value)}
        />
        <button type="submit" disabled={!task.trim()}>
          Add
        </button>
      </form>

      <section className="filters">
        {['all', 'active', 'completed'].map((option) => (
          <button
            key={option}
            type="button"
            className={filter === option ? 'active' : ''}
            onClick={() => setFilter(option)}
          >
            {option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        ))}
        <span>{remaining} remaining</span>
      </section>

      <ul className="todo-list">
        {filteredTodos.length === 0 && (
          <li className="empty">No todos match the current filter.</li>
        )}
        {filteredTodos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => dispatch(toggleTodo(todo.id))}
              />
              <span className={todo.isDone ? 'done' : ''}>{todo.task}</span>
            </label>
            <button
              type="button"
              className="delete"
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <footer>
        <button
          type="button"
          className="link"
          onClick={() => dispatch(clearCompleted())}
          disabled={!todos.some((todo) => todo.isDone)}
        >
          Clear completed
        </button>
      </footer>
    </div>
  )
}

export default App
