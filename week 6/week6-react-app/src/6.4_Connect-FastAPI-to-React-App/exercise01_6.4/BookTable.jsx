// Exercise 1 (BookTable): table of books with genre, price, star rating and review, plus Edit / Delete buttons
function BookTable({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p>No book found</p>
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
            <th>Genre</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Review</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td className="center">{book.published_year}</td>
              <td>{book.genre}</td>
              <td className="right">RM {book.price.toFixed(2)}</td>
              <td className="stars" title={`${book.rating} out of 5`}>
                {'★'.repeat(book.rating)}{'☆'.repeat(5 - book.rating)}
              </td>
              <td className="review" title={book.review || ''}>{book.review || '-'}</td>
              <td className="actions">
                <button onClick={() => onEdit(book)}>Edit</button>
                <button onClick={() => onDelete(book)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BookTable
