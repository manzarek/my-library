
import { useState, useMemo, useCallback } from 'react'
import BookCard from './components/BookCard'
import BookForm from './components/BookForm'
import UserContext from './context/UserContext'
import BooksContext from './context/BooksContext'

function App() {

    const user = {
        name: 'John',
        email: 'john@example.com'
    }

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

    const [formatFilter, setFormatFilter] = useState('All')

    const [searchTerm, setSearchTerm] = useState('')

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

    const deleteBook = useCallback((id) => {

        setBooks(currentBooks =>
            currentBooks.filter(book => book.id !== id)
        )

    }, [])

    function cancelEdit() {
        setBookToEdit(null)
    }

    const filteredBooks = useMemo(() => {

        return books.filter(book => {

            const matchesFormat =
                formatFilter === 'All' || book.format === formatFilter

            const matchesSearch =
                book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                book.author.toLowerCase().includes(searchTerm.toLowerCase())

            return matchesFormat && matchesSearch
        })

    }, [books, formatFilter, searchTerm])

    return (
        <UserContext.Provider value={user}>
            <div>
                <input
                    type="text"
                    placeholder="Search by title or author..."
                    value={searchTerm}
                    onChange={event => setSearchTerm(event.target.value)}
                />

                <select
                    value={formatFilter}
                    onChange={event => setFormatFilter(event.target.value)}
                >
                    <option value="All">All formats</option>
                    <option value="EPUB">EPUB</option>
                    <option value="PDF">PDF</option>
                    <option value="Paper">Paper</option>
                </select>

                {filteredBooks.length === 0 && (
                    <p>No books found.</p>
                )}

                <h1>My Library</h1>

                <h2>
                    {bookToEdit ? 'Edit book' : 'Add a book'}
                </h2>

                <BooksContext.Provider value={{ addBook, deleteBook }}>
                    <BookForm
                        onUpdateBook={updateBook}
                        bookToEdit={bookToEdit}
                        onCancelEdit={cancelEdit}
                    />

                    {/* Book collection */}
                    <h2>My books</h2>

                    {filteredBooks.map(book => (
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

                </BooksContext.Provider>


            </div>
        </UserContext.Provider>

    )
}

export default App
