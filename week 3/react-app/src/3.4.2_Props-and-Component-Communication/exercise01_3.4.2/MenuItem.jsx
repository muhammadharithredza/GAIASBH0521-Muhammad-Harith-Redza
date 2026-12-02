// Mini-Project Step 2: MenuItem - one menu item with image, name, price, optional description, tags and an Order Now button

function MenuItem({
  name = "Menu Item",
  description = "",
  price = 0,
  category = "general",
  isVegetarian = false,
  isSpicy = false,
  image = "/images/default-food.jpg",
  onOrder
}) {
  return (
    <div className="menu-item">
      <img src={image} alt={name} />
      <h3>{name} - ${price.toFixed(2)}</h3>
      {description && <p>{description}</p>}
      <p className="menu-item-category">Category: {category}</p>
      <p>
        {isVegetarian && <span>🌱 Vegetarian </span>}
        {isSpicy && <span>🌶️ Spicy</span>}
      </p>
      <button onClick={() => onOrder(name, price)}>
        Order Now
      </button>
    </div>
  )
}

export default MenuItem
