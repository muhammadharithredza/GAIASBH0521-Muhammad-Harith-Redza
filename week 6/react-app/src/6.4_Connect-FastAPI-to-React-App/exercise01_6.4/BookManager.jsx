// Exercise 1: Improved Book Manager - extra fields (genre, price, rating, review), search, genre filter and stats cards, split into components
// Start the backend first: week 6/backend/6.4_Connect-FastAPI-to-React-App/exercise01_6.4 -> uvicorn main:app --reload
import { useState, useEffect } from 'react'
import axios from 'axios'
import BookForm from './BookForm.jsx'
import BookTable from './BookTable.jsx'
import './BookManager.css'

const API_URL = 'http://localhost:8000'

function BookManager() {
  const [books, setBooks] = useState([])
  const [genres, setGenres] = useState([])
  const [stats, setStats] = useState({ total_books: 0, average_price: 0, average_rating: 0 })
  const [search, setSearch] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [editingBook, setEditingBook] = useState(null)
  const [message, setMessage] = useState('')

  const fetchBooks = async (searchText, genre) => {
    try {
      const response = await axios.get(`${API_URL}/books`, {
        params: { search: searchText || undefined, genre: genre || undefined },
      })
      setBooks(response.data)
    } catch (error) {
      console.error('Error fetching books:', error)
      setMessage('Could not load books. Is the FastAPI server running?')
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/books/stats`)
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  // Genre list and stats load once on mount
  useEffect(() => {
    axios
      .get(`${API_URL}/genres`)
      .then((response) => setGenres(response.data))
      .catch((error) => console.error('Error fetching genres:', error))
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetching data on mount is the pattern taught in the slides; state is set after the request finishes
    fetchStats()
  }, [])

  // Books reload whenever the search box or genre filter changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetching data on mount is the pattern taught in the slides; state is set after the request finishes
    fetchBooks(search, genreFilter)
  }, [search, genreFilter])

  const refresh = () => {
    fetchBooks(search, genreFilter)
    fetchStats()
  }

  // Shows the API's error detail (e.g. a validation message) instead of a generic alert
  const showError = (error, fallback) => {
    const detail = error.response?.data?.detail
    setMessage(typeof detail === 'string' ? detail : fallback)
  }

  const saveBook = async (book) => {
    try {
      if (editingBook) {
        await axios.put(`${API_URL}/books/${editingBook.id}`, book)
        setMessage('Book updated')
      } else {
        await axios.post(`${API_URL}/books`, book)
        setMessage('Book added')
      }
      setEditingBook(null)
      refresh()
      return true
    } catch (error) {
      console.error('Error saving book:', error)
      showError(error, 'Error saving book. Check the values and try again.')
      return false
    }
  }

  const deleteBook = async (book) => {
    if (!window.confirm(`Delete "${book.title}"?`)) return
    try {
      await axios.delete(`${API_URL}/books/${book.id}`)
      setMessage('Book deleted')
      if (editingBook?.id === book.id) setEditingBook(null)
      refresh()
    } catch (error) {
      console.error('Error deleting book:', error)
      showError(error, 'Error deleting book')
    }
  }

  return (
    <div className="book-manager">
      <h2>Book Catalog Manager</h2>

      <div className="stats">
        <div className="stat-card">
          <span className="stat-value">{stats.total_books}</span>
          <span className="stat-label">Books</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">RM {Number(stats.average_price).toFixed(2)}</span>
          <span className="stat-label">Average price</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{stats.average_rating} / 5</span>
          <span className="stat-label">Average rating</span>
        </div>
      </div>

      {message && (
        <p className="message" onClick={() => setMessage('')} title="Click to dismiss">
          {message}
        </p>
      )}

      <div className="layout">
        <BookForm
          key={editingBook ? editingBook.id : 'new'}
          genres={genres}
          editingBook={editingBook}
          onSave={saveBook}
          onCancel={() => setEditingBook(null)}
        />

        <div className="panel list-panel">
          <div className="filters">
            <input
              type="text"
              placeholder="Search title or author"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}>
              <option value="">All genres</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          <BookTable books={books} onEdit={setEditingBook} onDelete={deleteBook} />
        </div>
      </div>
    </div>
  )
}

export default BookManager
