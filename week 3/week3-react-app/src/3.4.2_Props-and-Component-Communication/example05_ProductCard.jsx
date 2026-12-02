// Example 05: Practical example - ProductCard with default values, conditional rendering and a callback prop (events flow up)

function ProductCard({
  id,
  name = "Unknown Product",
  price = 0,
  image = "/images/product.jpg",
  isOnSale = false,
  onAddToCart
}) {
  const handleAddToCart = () => {
    if (typeof onAddToCart === 'function') {
      onAddToCart(id, name, price)
    } else {
      console.warn('onAddToCart is not a function')
    }
  }

  return (
    <div className="product-card">
      <img src={image} alt={name} width="200" />
      <h3>{name}</h3>
      <div className="price">
        <span className={isOnSale ? 'sale-price' : ''}>
          ${price.toFixed(2)}
        </span>
        {isOnSale && <span className="sale-badge"> SALE!</span>}
      </div>
      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  )
}

function ProductList() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 999.99,
      image: "/images/laptop.jpg",
      isOnSale: true
    },
    {
      id: 2,
      name: "Mouse",
      price: 29.99,
      image: "/images/mouse.jpg"
    }
  ]

  const handleAddToCart = (id, name, price) => {
    console.log(`Added ${name} (${id}) - $${price} to cart`)
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          {...product}
          onAddToCart={handleAddToCart}
        />
      ))}
    </div>
  )
}

export default ProductList
