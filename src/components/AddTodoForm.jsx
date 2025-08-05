import styles from './AddTodoForm.module.css'

export const AddTodoForm = ({ newTodo, setNewTodo, handleAddTodo }) => {
  return (
    <form onSubmit={handleAddTodo} className={styles.form}>
      <input
        className={styles.input}
        type="text"
        name="new-todo"
        value={newTodo}
        onChange={e => setNewTodo(e.target.value)}
        placeholder="Введите новое дело"
      />
      <button className={styles.button} type="submit">
        Добавить
      </button>
    </form>
  )
}
