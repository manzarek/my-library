function BookCard({
    id,
    title,
    author,
    publisher,
    format,
    onDelete,
    onEdit
}) {
    return (
        <article>
            <h2>{title}</h2>
            <p>Author: {author}</p>
            <p>Publisher: {publisher}</p>
            <p>Format: {format}</p>

            <button onClick={() => onEdit(id)}>
                Edit
            </button>

            <button onClick={() => onDelete(id)}>
                Delete
            </button>
        </article>
    )
}

export default BookCard