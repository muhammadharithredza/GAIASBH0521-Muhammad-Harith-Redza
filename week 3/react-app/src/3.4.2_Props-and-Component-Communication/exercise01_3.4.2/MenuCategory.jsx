// Mini-Project Step 3: MenuCategory - groups menu items under a category name
import MenuItem from './MenuItem.jsx'

function MenuCategory({ categoryName = "Category", items = [], onItemOrder }) {
  // Check if the items array is valid and not empty
  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div>
        <h2>{categoryName}</h2>
        <p>No items available in this category</p>
      </div>
    )
  }

  return (
    <div>
      <h2>{categoryName}</h2>
      {items.map(item => (
        <MenuItem
          key={item.id}
          {...item}
          onOrder={onItemOrder}
        />
      ))}
    </div>
  )
}

export default MenuCategory
