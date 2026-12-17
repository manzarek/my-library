
import { useState } from 'react'
import BookCard from './components/BookCard'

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

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        format: 'EPUB'
    })

    // Handle form input changes
    function handleChange(event) {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    // Add a new book
    function handleSubmit(event) {
        event.preventDefault()

        const newBook = {
            id: Date.now(),
            ...formData
        }

        setBooks(currentBooks => [...currentBooks, newBook])

        // Reset form
        setFormData({
            title: '',
            author: '',
            publisher: '',
            format: 'EPUB'
        })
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

            {/* Add book form */}
            <h2>Add a book</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Title</label>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Author</label>
                    <input
                        type="text"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label>Publisher</label>
                    <input
                        type="text"
                        name="publisher"
                        value={formData.publisher}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label>Format</label>
                    <select
                        name="format"
                        value={formData.format}
                        onChange={handleChange}
                    >
                        <option value="EPUB">EPUB</option>
                        <option value="PDF">PDF</option>
                        <option value="Paper">Paper</option>
                    </select>
                </div>

                <button type="submit">
                    Add book
                </button>

            </form>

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
                />
            ))}

        </div>
    )
}

export default App
