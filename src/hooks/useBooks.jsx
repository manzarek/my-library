import { useContext } from 'react'
import BooksContext from '../context/BooksContext'

function useBooks() {
    return useContext(BooksContext)
}

export default useBooks
