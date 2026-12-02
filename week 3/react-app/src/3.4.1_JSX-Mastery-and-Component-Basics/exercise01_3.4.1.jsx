// Practice Exercise 1: Product Card component - reusable card with product image, name, price, description and an Add to cart button
import './exercise01_3.4.1.css'

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="product-price">RM {product.price.toFixed(2)}</p>
      <p className="product-description">{product.description}</p>
      <button onClick={() => console.log(`${product.name} added to cart`)}>
        Add to cart
      </button>
    </div>
  )
}

function ProductCardExercise() {
  const products = [
    {
      id: 1,
      name: "Apple",
      price: 4.5,
      description: "Fresh red apples, sold per kilogram.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXx5m5XqYU6_NsosX3-Beeg9G0M3glH3icnp2Wfi-y3g&s",
    },
    {
      id: 2,
      name: "Pokemon",
      price: 59.9,
      description: "Collectible Pokemon item.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGJMik-KmusG9b8kYInmV3m8knx_4d1Ey3JPKUFNZRJw&s=10",
    },
    {
      id: 3,
      name: "Edible Stuff",
      price: 100,
      description: "A box of snacks for the whole team.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLJ5EkYJBAPWJ7p-XlhVDMeaS6qHtkUfMYF8zVJUCFow&s=10",
    },
  ]

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductCardExercise
