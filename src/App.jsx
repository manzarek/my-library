
import { useState } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'

function App() {

    // Initial book collection
    const [books, setBooks] = useState([
        {
            id: 1,
            title: 'The Pragmatic Programmer',
            author: 'David Thomas',
            publisher: 'Addison-Wesley',
            format: 'EPUB'
        },
        {
            id: 2,
            title: 'Clean Code',
            author: 'Robert C. Martin',
            publisher: 'Prentice Hall',
            format: 'Paper'
        },
        {
            id: 3,
            title: 'Design Patterns',
            author: 'Erich Gamma',
            publisher: 'Addison-Wesley',
            format: 'PDF'
        }
    ])
    const [bookToEdit, setBookToEdit] = useState(null)

    function addBook(bookData) {
        const newBook = {
            id: Date.now(),
            ...bookData
        }

        setBooks(currentBooks => [...currentBooks, newBook])
    }

    function editBook(book) {
        setBookToEdit(book)
    }

    function updateBook(updatedBook) {
        setBooks(currentBooks =>
            currentBooks.map(book =>
                book.id === updatedBook.id
                    ? updatedBook
                    : book
            )
        )

        setBookToEdit(null)
    }

    // Delete a book
    function deleteBook(id) {
        setBooks(currentBooks =>
            currentBooks.filter(book => book.id !== id)
        )
    }

    return (
        <div>
            <h1>My Library</h1>

            <h2>Add a book</h2>

            <BookForm onAddBook={addBook} />

            {/* Book collection */}
            <h2>My books</h2>

            {books.map(book => (
                <BookCard
                    key={book.id}
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    publisher={book.publisher}
                    format={book.format}
                    onDelete={deleteBook}
                    onEdit={() => editBook(book)}
                />
            ))}

        </div>
    )
}

export default App
