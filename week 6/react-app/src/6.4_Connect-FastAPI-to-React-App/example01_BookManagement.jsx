// Example 1: Book Management System - React frontend that calls the FastAPI books API (GET, POST, PUT, DELETE) with axios
// Start the backend first: week 6/backend/6.4_Connect-FastAPI-to-React-App/example01_books-api-cors -> uvicorn main:app --reload
import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'
const emptyForm = { title: '', author: '', published_year: '' }

const cardStyle = {
  border: '1.5px solid #000000',
  borderRadius: '10px',
  padding: '20px',
  boxSizing: 'border-box',
}
const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold', textAlign: 'left' }
const inputStyle = { width: '100%', padding: '8px', boxSizing: 'border-box' }
const cellStyle = { border: '1px solid #000000', padding: '8px' }

function BookManagement() {
  const [books, setBooks] = useState([])
  const [formData, setFormData] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  // GET request
  const fetchAllBooks = async () => {
    try {
      const response = await axios.get(`${API_URL}/books`)
      setBooks(response.data)
    } catch (error) {
      console.error('Error fetching books:', error)
    }
  }

  // Load the books once when the component mounts
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetching data on mount is the pattern taught in the slides; state is set after the request finishes
    fetchAllBooks()
  }, [])

  const bookFromForm = () => ({
    title: formData.title,
    author: formData.author,
    published_year: parseInt(formData.published_year),
  })

  // POST request
  const createBook = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/books`, bookFromForm())
      setFormData(emptyForm)
      fetchAllBooks()
    } catch (error) {
      console.error('Error creating book:', error)
      alert('Error adding book')
    }
  }

  // PUT request
  const updateBook = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`${API_URL}/books/${editingId}`, bookFromForm())
      setFormData(emptyForm)
      setEditingId(null)
      fetchAllBooks()
    } catch (error) {
      console.error('Error updating book:', error)
      alert('Error updating book')
    }
  }

  // DELETE request
  const deleteBook = async (bookId) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return
    try {
      await axios.delete(`${API_URL}/books/${bookId}`)
      fetchAllBooks()
    } catch (error) {
      console.error('Error deleting book:', error)
      alert('Error deleting book')
    }
  }

  const startEdit = (book) => {
    setEditingId(book.id)
    setFormData({ title: book.title, author: book.author, published_year: book.published_year })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormData(emptyForm)
  }

  return (
    <>
      <h2 style={{ textAlign: 'center', margin: '10px 0 20px' }}>Book Management System</h2>

      <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexWrap: 'wrap', maxWidth: '1600px', margin: '0 auto', padding: '0 20px' }}>
        {/* Form */}
        <div style={{ ...cardStyle, flex: '0 0 340px' }}>
          <h3 style={{ margin: '0 0 15px 0' }}>{editingId ? 'Update Book' : 'Add New Book'}</h3>
          <form onSubmit={editingId ? updateBook : createBook} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <label style={labelStyle}>Title</label>
              <input
                type="text"
                placeholder="Enter book title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Author</label>
              <input
                type="text"
                placeholder="Enter author name"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                required
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Published Year</label>
              {/* max uses the current year instead of a hard-coded 2025 */}
              <input
                type="number"
                placeholder="Enter publication year"
                value={formData.published_year}
                onChange={(e) => setFormData({ ...formData, published_year: e.target.value })}
                required
                min="1801"
                max={new Date().getFullYear()}
                style={inputStyle}
              />
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ flex: 1, padding: '10px' }}>
                {editingId ? 'Update Book' : 'Add Book'}
              </button>
              {editingId && (
                <button type="button" onClick={cancelEdit} style={{ flex: 1, padding: '10px' }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table */}
        <div style={{ ...cardStyle, flex: 1, minWidth: '500px', maxHeight: '70vh', overflowY: 'auto' }}>
          <h3 style={{ margin: '0 0 15px 0' }}>Books List</h3>
          {books.length === 0 ? (
            <p>No book available</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: '#000000', color: '#ffffff' }}>
                <tr>
                  <th style={cellStyle}>Title</th>
                  <th style={cellStyle}>Author</th>
                  <th style={cellStyle}>Year</th>
                  <th style={cellStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td style={cellStyle}>{book.title}</td>
                    <td style={cellStyle}>{book.author}</td>
                    <td style={{ ...cellStyle, textAlign: 'center' }}>{book.published_year}</td>
                    <td style={{ ...cellStyle, textAlign: 'center', whiteSpace: 'nowrap' }}>
                      <button onClick={() => startEdit(book)} style={{ marginRight: '8px', padding: '6px 12px' }}>Edit</button>
                      <button onClick={() => deleteBook(book.id)} style={{ padding: '6px 12px' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  )
}

export default BookManagement
