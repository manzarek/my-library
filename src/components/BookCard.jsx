import { memo } from 'react'
import useUser from '../hooks/useUser'
import useBooks from '../hooks/useBooks'

function BookCard({
    id,
    title,
    author,
    publisher,
    format,
    onEdit
}) {
    const user = useUser()
    const { deleteBook } = useBooks()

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

            <button onClick={() => deleteBook(id)}>
                Delete
            </button>
        </article>
    )
}

export default memo(BookCard)