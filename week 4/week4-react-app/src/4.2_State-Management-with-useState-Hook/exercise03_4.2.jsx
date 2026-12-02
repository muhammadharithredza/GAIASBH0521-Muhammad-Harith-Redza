// Exercise 3: Personal Expense Tracker - add expenses (description, amount, category), list them, filter by category, delete, and show the total
import { useState } from 'react'

function ExpenseTracker() {
  const [expenses, setExpenses] = useState([])
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('food')
  const [filter, setFilter] = useState('all')

  const categories = ['food', 'transport', 'bills', 'entertainment', 'other']

  const addExpense = () => {
    if (!description.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter a description and an amount above 0.')
      return
    }
    setExpenses([
      ...expenses,
      { id: Date.now(), description, amount: Number(amount), category },
    ])
    setDescription('')
    setAmount('')
    setCategory('food')
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  const filteredExpenses =
    filter === 'all'
      ? expenses
      : expenses.filter((expense) => expense.category === filter)

  const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div>
      <h2>Personal Expense Tracker</h2>

      {/* Form to add expenses */}
      <div>
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount (RM)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <button onClick={addExpense}>Add Expense</button>
      </div>

      {/* Filter dropdown */}
      <div>
        <label>
          Filter by category:
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">all</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Expenses list */}
      <ul>
        {filteredExpenses.map((expense) => (
          <li key={expense.id}>
            {expense.description} ({expense.category}) - RM {expense.amount.toFixed(2)}
            <button onClick={() => deleteExpense(expense.id)}>Delete</button>
          </li>
        ))}
      </ul>
      {filteredExpenses.length === 0 && <p>No expenses to show.</p>}

      {/* Total calculation */}
      <h3>Total: RM {total.toFixed(2)}</h3>
    </div>
  )
}

export default ExpenseTracker
