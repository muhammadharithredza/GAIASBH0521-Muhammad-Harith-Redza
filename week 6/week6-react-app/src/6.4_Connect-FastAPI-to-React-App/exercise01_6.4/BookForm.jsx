// Exercise 1 (BookForm): add / edit form with all the book fields; the parent gives it a new key when editing a different book so the form resets
import { useState } from 'react'

const emptyForm = { title: '', author: '', published_year: '', genre: '', price: '', rating: '5', review: '' }

function toForm(book) {
  if (!book) return emptyForm
  return {
    title: book.title,
    author: book.author,
    published_year: String(book.published_year),
    genre: book.genre,
    price: String(book.price),
    rating: String(book.rating),
    review: book.review || '',
  }
}

function BookForm({ genres, editingBook, onSave, onCancel }) {
  const [form, setForm] = useState(toForm(editingBook))

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const saved = await onSave({
      title: form.title,
      author: form.author,
      published_year: parseInt(form.published_year),
      genre: form.genre,
      price: parseFloat(form.price),
      rating: parseInt(form.rating),
      review: form.review.trim() === '' ? null : form.review,
    })
    if (saved && !editingBook) setForm(emptyForm)
  }

  return (
    <div className="panel form-panel">
      <h3>{editingBook ? 'Update Book' : 'Add New Book'}</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} minLength={3} required />
        </label>
        <label>
          Author
          <input name="author" value={form.author} onChange={handleChange} minLength={3} required />
        </label>
        <div className="row">
          <label>
            Year
            <input
              name="published_year"
              type="number"
              min="1801"
              max={new Date().getFullYear()}
              value={form.published_year}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Genre
            <select name="genre" value={form.genre} onChange={handleChange} required>
              <option value="">Choose...</option>
              {genres.map((genre) => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="row">
          <label>
            Price (RM)
            <input
              name="price"
              type="number"
              min="0"
              max="10000"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Rating
            <select name="rating" value={form.rating} onChange={handleChange}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>{'★'.repeat(n)}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Review (optional)
          <textarea name="review" rows="3" maxLength={500} value={form.review} onChange={handleChange} />
          <small>{form.review.length}/500</small>
        </label>
        <div className="buttons">
          <button type="submit">{editingBook ? 'Update Book' : 'Add Book'}</button>
          {editingBook && (
            <button type="button" onClick={onCancel}>Cancel</button>
          )}
        </div>
      </form>
    </div>
  )
}

export default BookForm
