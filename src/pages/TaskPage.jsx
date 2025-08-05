import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styles from '../components/TodoItem.module.css'

export const TaskPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState('')
  const [task, setTask] = useState(null)

  useEffect(() => {
    fetch(`http://localhost:3001/todos/${id}`)
      .then(response => response.json())
      .then(data => {
        setTask(data)
        setEditedText(data.text)
      })
  }, [id])

  const handleSave = () => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: editedText }),
    }).then(() => {
      setTask({ ...task, text: editedText })
      setIsEditing(false)
    })
  }
  const handleDelete = () => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'DELETE',
    }).then(() => {
      navigate('/')
    })
  }

  if (!task) return <div>Загрузка...</div>

  return (
    <div className={styles.taskPage}>
      <button onClick={() => navigate(-1)}>Назад</button>

      {isEditing ? (
        <div>
          <input
            type="text"
            value={editedText}
            onChange={e => setEditedText(e.target.value)}
          />
          <button onClick={handleSave}>Сохранить</button>
        </div>
      ) : (
        <div>
          <h2>{task.text}</h2>
          <button className={styles.editing} onClick={() => setIsEditing(true)}>
            Редактировать
          </button>
          <button className={styles.delete} onClick={handleDelete}>
            Удалить
          </button>
        </div>
      )}
    </div>
  )
}
