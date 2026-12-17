import BookCard from './components/BookCard'
import { useState } from 'react'

function App() {

    const [books, setBooks] = useState([
        {
            id: 1,
            title: 'The Pragmatic Programmer',
            author: 'David Thomas',
            format: 'EPUB'
        },
        {
            id: 2,
            title: 'Clean Code',
            author: 'Robert C. Martin',
            format: 'Paper'
        },
        {
            id: 3,
            title: 'Design Patterns',
            author: 'Erich Gamma',
            format: 'PDF'
        }
    ])


    function addBook() {
        const newBook = {
            id: 4,
            title: 'JavaScript: The Good Parts',
            author: 'Douglas Crockford',
            format: 'EPUB'
        };
        setBooks(currentBooks => [...currentBooks, newBook])
    }

    function deleteBook(id) {
        setBooks(currentBooks =>
            currentBooks.filter(book => book.id !== id)
        )
    }

    return (
        <div>
            <h1>My Library</h1>

            <button onClick={addBook}>
                Add book
            </button>

            {books.map(book => (
                <BookCard
                    key={book.id}
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    format={book.format}
                    onDelete={deleteBook}
                />
            ))}
        </div>
    )

}

export default App
