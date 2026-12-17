import { useState } from 'react'

function BookCard({ title, author, format }) {

    const [status, setStatus] = useState('To read')

    function changeStatus() {
        setStatus(currentStatus =>
            currentStatus === 'To read' ? 'Reading' : 'To read'
        )
    }

    return (
        <article>
            <h2>{title}</h2>
            <p>Author: {author}</p>
            <p>Format: {format}</p>
            <p>Status: {status}</p>

            <button onClick={changeStatus}>
                Start reading
            </button>
        </article>
    )
}

export default BookCard