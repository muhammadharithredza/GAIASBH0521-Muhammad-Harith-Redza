// Example 6: Understanding Keys - array index as key (bad), a stable unique id (good), and name plus index when there is no id
const items = [
  { id: 'a1', name: 'Apple' },
  { id: 'b2', name: 'Banana' },
  { id: 'c3', name: 'Cherry' },
]

function KeysDemo() {
  return (
    <div>
      {/* ❌ Bad - using array index as key (breaks when items are added, removed or reordered) */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item.name}</li>
        ))}
      </ul>

      {/* ✅ Good - using a unique, stable identifier */}
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>

      {/* ✅ Good - creating a unique key when no ID exists */}
      <ul>
        {items.map((item, index) => (
          <li key={`${item.name}-${index}`}>{item.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default KeysDemo
