import { Link } from 'react-router-dom'
import styles from './TodoItem.module.css'

export const TodoItem = ({ todo = {} }) => {
  const displayText =
    todo.text.length > 20 ? `${todo.text.substring(0, 20)}...` : todo.text

  return (
    <li className={styles.li}>
      <Link to={`/task/${todo.id}`} className={styles.link}>
        {displayText}
      </Link>
    </li>
  )
}
