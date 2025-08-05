import { useEffect, useState } from 'react'
import { AddTodoForm } from '../components/AddTodoForm'
import styles from './HomePage.module.css'
import { TodoItem } from '../components/TodoItem'
import debounce from 'lodash.debounce'

export const HomePage = () => {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [searchTodo, setSearchTodo] = useState('')
  const [sortingTodo, setSortingTodo] = useState(false)

  const debouncedSearch = debounce(searchText => {
    setSearchTodo(searchText)
  }, 200)

  useEffect(() => {
    fetch('http://localhost:3001/todos')
      .then(response => response.json())
      .then(data => setTodos(data))
  }, [])

  const handleAddTodo = e => {
    e.preventDefault()
    if (!newTodo) return

    fetch('http://localhost:3001/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newTodo, completed: false }),
    })
      .then(response => response.json())
      .then(data => {
        setTodos([...todos, data])
      })
      .finally(() => setNewTodo(''))
  }

  let filteredTodos = searchTodo
    ? todos.filter(todo => todo.text.toLowerCase().includes(searchTodo.toLowerCase()))
    : [...todos]

  if (sortingTodo) {
    filteredTodos.sort((a, b) => a.text.localeCompare(b.text))
  }

  return (
    <div className={styles.home}>
      <h1>Список дел</h1>
      <AddTodoForm
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        handleAddTodo={handleAddTodo}
      />
      <input
        className={styles.search}
        type="text"
        placeholder="Поиск дел..."
        value={searchTodo}
        onChange={e => debouncedSearch(e.target.value)}
      />
      <button className={styles.sortButton} onClick={() => setSortingTodo(!sortingTodo)}>
        {sortingTodo ? 'Отменить сортировку' : 'Отсортировать А-Я'}
      </button>
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  )
}
