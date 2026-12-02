// Exercise 01 (3.4.2): Mini-Project Restaurant Menu Display - MenuApp brings RestaurantHeader and 3 MenuCategory components together
import './MenuApp.css'
import RestaurantHeader from './RestaurantHeader.jsx'
import MenuCategory from './MenuCategory.jsx'

function MenuApp() {
  const restaurantInfo = {
    restaurantName: "Bella Vista",
    tagline: "Authentic Italian Cuisine",
    rating: 4.5,
    cuisine: "Italian"
  }

  const menuData = {
    appetizers: [
      {
        id: 1,
        name: "Bruschetta",
        description: "Grilled bread with tomatoes and basil",
        price: 8.99,
        category: "appetizer",
        isVegetarian: true,
        isSpicy: false,
        image: "/images/bruschetta.jpg"
      },
      {
        id: 2,
        name: "Spicy Chicken Wings",
        description: "Crispy wings tossed in chilli sauce",
        price: 10.5,
        category: "appetizer",
        isVegetarian: false,
        isSpicy: true,
        image: "/images/chicken-wings.jpg"
      }
    ],
    mains: [
      {
        id: 3,
        name: "Margherita Pizza",
        description: "Tomato, mozzarella and fresh basil",
        price: 15.99,
        category: "main",
        isVegetarian: true,
        isSpicy: false,
        image: "/images/margherita-pizza.jpg"
      },
      {
        id: 4,
        name: "Spaghetti Arrabbiata",
        description: "Pasta in a spicy tomato and garlic sauce",
        price: 14.5,
        category: "main",
        isVegetarian: true,
        isSpicy: true,
        image: "/images/spaghetti-arrabbiata.jpg"
      },
      {
        id: 5,
        name: "Chicken Parmigiana",
        description: "Breaded chicken with tomato sauce and cheese",
        price: 18.99,
        category: "main",
        isVegetarian: false,
        isSpicy: false,
        image: "/images/chicken-parmigiana.jpg"
      }
    ],
    desserts: [
      {
        id: 6,
        name: "Tiramisu",
        description: "Coffee-soaked sponge with mascarpone cream",
        price: 7.5,
        category: "dessert",
        isVegetarian: true,
        isSpicy: false,
        image: "/images/tiramisu.jpg"
      }
    ]
  }

  // Accepts the item name and price, shows an alert and logs the order
  function handleItemOrder(itemName, price) {
    alert(`You ordered: ${itemName} - $${price.toFixed(2)}`)
    console.log("Order placed for:", itemName, price)
  }

  return (
    <div className="menu-app">
      <RestaurantHeader {...restaurantInfo} />

      <MenuCategory
        categoryName="Appetizers"
        items={menuData.appetizers}
        onItemOrder={handleItemOrder}
      />
      <MenuCategory
        categoryName="Main Courses"
        items={menuData.mains}
        onItemOrder={handleItemOrder}
      />
      <MenuCategory
        categoryName="Desserts"
        items={menuData.desserts}
        onItemOrder={handleItemOrder}
      />
    </div>
  )
}

export default MenuApp
