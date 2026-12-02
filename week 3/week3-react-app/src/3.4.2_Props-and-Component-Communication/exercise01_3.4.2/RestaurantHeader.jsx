// Mini-Project Step 1: RestaurantHeader - restaurant name, tagline, cuisine and star rating

// Function to render stars based on the rating number
function renderStars(rating) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating - fullStars >= 0.5
  return "⭐".repeat(fullStars) + (hasHalfStar ? "½" : "") + ` (${rating})`
}

function RestaurantHeader({
  restaurantName = "Our Restaurant",
  tagline = "Delicious food for everyone",
  rating = 0,
  cuisine = "International"
}) {
  return (
    <div className="restaurant-header">
      <h1>{restaurantName}</h1>
      <p>{tagline}</p>
      <p>Cuisine: {cuisine}</p>
      <p>Rating: {renderStars(rating)}</p>
    </div>
  )
}

export default RestaurantHeader
