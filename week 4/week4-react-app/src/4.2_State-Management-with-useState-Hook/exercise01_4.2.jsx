// Exercise 1: Temperature Converter - two inputs (Celsius and Fahrenheit) that convert each other in real time
import { useState } from 'react'

function TemperatureConverter() {
  const [celsius, setCelsius] = useState('')
  const [fahrenheit, setFahrenheit] = useState('')

  // When Celsius changes, work out Fahrenheit: F = C x 9/5 + 32
  const handleCelsiusChange = (e) => {
    const value = e.target.value
    setCelsius(value)
    setFahrenheit(value === '' ? '' : ((value * 9) / 5 + 32).toFixed(2))
  }

  // When Fahrenheit changes, work out Celsius: C = (F - 32) x 5/9
  const handleFahrenheitChange = (e) => {
    const value = e.target.value
    setFahrenheit(value)
    setCelsius(value === '' ? '' : (((value - 32) * 5) / 9).toFixed(2))
  }

  return (
    <div>
      <h2>Temperature Converter</h2>
      <label>
        Celsius:
        <input type="number" value={celsius} onChange={handleCelsiusChange} />
      </label>
      <br />
      <label>
        Fahrenheit:
        <input type="number" value={fahrenheit} onChange={handleFahrenheitChange} />
      </label>
    </div>
  )
}

export default TemperatureConverter
