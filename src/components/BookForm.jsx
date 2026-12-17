
import { useState } from 'react'

function BookForm({ onAddBook }) {

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        publisher: '',
        format: 'EPUB'
    })

    function handleChange(event) {
        const { name, value } = event.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    function handleSubmit(event) {
        event.preventDefault()

        onAddBook(formData)

        setFormData({
            title: '',
            author: '',
            publisher: '',
            format: 'EPUB'
        })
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
                Add book
            </button>

        </form>
    )
}

export default BookForm
