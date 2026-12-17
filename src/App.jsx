import BookCard from './components/BookCard'

function App() {
    return (
        <div>
            <h1>My Library</h1>

            <BookCard
                title="The Pragmatic Programmer"
                author="David Thomas"
                format="EPUB"
            />

            <BookCard
                title="Clean Code"
                author="Robert C. Martin"
                format="Paper"
            />

            <BookCard
                title="Design Patterns"
                author="Erich Gamma"
                format="PDF"
            />
        </div>
    )
}

export default App