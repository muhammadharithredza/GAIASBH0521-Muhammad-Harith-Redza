// Example 5: Dynamic Lists and the map() function - a basic list, and a list with conditional elements inside each item
const products = [
  { id: 1, name: 'Laptop', price: 999, onSale: true },
  { id: 2, name: 'Phone', price: 699, onSale: false },
  { id: 3, name: 'Headphones', price: 199, onSale: true },
]

// Basic list rendering
function ProductList({ products }) {
  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} - ${product.price}
        </li>
      ))}
    </ul>
  )
}

// Complex list with conditional elements
function EnhancedProductList({ products, userRole }) {
  return (
    <div>
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          {product.onSale && <span className="sale-badge">ON SALE!</span>}
          {userRole === 'admin' && <button>Edit Product</button>}
        </div>
      ))}
    </div>
  )
}

function ListsDemo() {
  return (
    <div>
      <h3>Basic list</h3>
      <ProductList products={products} />
      <h3>Enhanced list (admin view)</h3>
      <EnhancedProductList products={products} userRole="admin" />
    </div>
  )
}

export default ListsDemo
