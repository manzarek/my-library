import { memo } from 'react'
import { useContext } from 'react'
import UserContext from '../context/UserContext'

function BookCard({
    id,
    title,
    author,
    publisher,
    format,
    onDelete,
    onEdit
}) {
    const user = useContext(UserContext)

    return (
        <article>
            <h2>{title}</h2>
            <p>Author: {author}</p>
            <p>Publisher: {publisher}</p>
            <p>Format: {format}</p>
            <p>Added by: {user.name}</p>
            
            <button onClick={() => onEdit(id)}>
                Edit
            </button>

            <button onClick={() => onDelete(id)}>
                Delete
            </button>
        </article>
    )
}

export default memo(BookCard)