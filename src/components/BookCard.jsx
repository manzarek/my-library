function BookCard({ title, author, format }) {
    return (
        <article>
            <h2>{title}</h2>
            <p>Author: {author}</p>
            <p>Format: {format}</p>
        </article>
    )
}

export default BookCard