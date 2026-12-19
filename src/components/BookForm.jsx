
import { useState, useEffect } from 'react'
import useBooks from '../hooks/useBooks'

function BookForm({
    onUpdateBook,
    bookToEdit,
    onCancelEdit
}) {
    const { addBook } = useBooks()

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        format: 'EPUB'
    })

    useEffect(() => {

        if (bookToEdit) {
            setFormData({
                title: bookToEdit.title,
                author: bookToEdit.author,
                publisher: bookToEdit.publisher,
                format: bookToEdit.format
            })
        } else {
            setFormData({
                title: '',
                author: '',
                publisher: '',
                format: 'EPUB'
            })
        }

    }, [bookToEdit])

    function handleChange(event) {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (bookToEdit) {
            onUpdateBook({
                ...bookToEdit,
                ...formData
            })
        } else {
            addBook(formData)
        }
    }

    return (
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
                {bookToEdit ? 'Save changes' : 'Add book'}
            </button>

            {bookToEdit && (
                <button type="button" onClick={onCancelEdit}>
                    Cancel
                </button>
            )}

        </form>
    )
}

export default BookForm
