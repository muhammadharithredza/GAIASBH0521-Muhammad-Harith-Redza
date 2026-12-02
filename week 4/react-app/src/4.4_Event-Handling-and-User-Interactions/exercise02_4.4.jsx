// Exercise 2: Real-time Search Filter - search as you type, filter by category, click to favourite, Escape clears, Enter selects the first result
import { useState } from 'react'

const products = [
  { id: 1, name: 'Laptop', category: 'electronics', price: 3500 },
  { id: 2, name: 'Wireless Mouse', category: 'electronics', price: 80 },
  { id: 3, name: 'Headphones', category: 'electronics', price: 250 },
  { id: 4, name: 'T-Shirt', category: 'clothing', price: 45 },
  { id: 5, name: 'Running Shoes', category: 'clothing', price: 320 },
  { id: 6, name: 'Cookbook', category: 'books', price: 60 },
  { id: 7, name: 'JavaScript Guide', category: 'books', price: 120 },
]

function SearchFilter() {
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('all')
  const [favorites, setFavorites] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = category === 'all' || product.category === category
    return matchesSearch && matchesCategory
  })

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setSearchTerm('')
    } else if (e.key === 'Enter') {
      if (filteredProducts.length > 0) {
        setSelectedProduct(filteredProducts[0])
      }
    }
  }

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  return (
    <div>
      <h2>Product Search</h2>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search... (Escape to clear, Enter to select first)"
        style={{ width: '300px' }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="books">Books</option>
      </select>

      {selectedProduct && (
        <p>
          Selected: <strong>{selectedProduct.name}</strong> (RM {selectedProduct.price})
        </p>
      )}

      <ul>
        {filteredProducts.map((product) => (
          <li key={product.id}>
            {product.name} ({product.category}) - RM {product.price}
            <button onClick={() => toggleFavorite(product.id)}>
              {favorites.includes(product.id) ? '★ Favourite' : '☆ Add to favourites'}
            </button>
          </li>
        ))}
      </ul>
      {filteredProducts.length === 0 && <p>No products match your search.</p>}

      <h3>Favourites ({favorites.length})</h3>
      <ul>
        {products
          .filter((product) => favorites.includes(product.id))
          .map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
      </ul>
    </div>
  )
}

export default SearchFilter
