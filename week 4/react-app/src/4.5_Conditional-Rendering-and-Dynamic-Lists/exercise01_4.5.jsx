// Exercise 1: Weather Dashboard - weather icons per condition, show/hide forecast, temperature colours, loading and error states, empty state with no location
import { useState } from 'react'

// Pretend weather data for each location (an API is only used from 5.2 onwards)
const weatherData = {
  melaka: { name: 'Melaka', condition: 'sunny', temperature: 33, forecast: ['Sunny', 'Sunny', 'Cloudy'] },
  sabah: { name: 'Sabah', condition: 'rainy', temperature: 26, forecast: ['Rainy', 'Thunderstorm', 'Cloudy'] },
  sarawak: { name: 'Sarawak', condition: 'cloudy', temperature: 29, forecast: ['Cloudy', 'Rainy', 'Sunny'] },
  cameron: { name: 'Cameron Highlands', condition: 'cold', temperature: 17, forecast: ['Foggy', 'Cloudy', 'Rainy'] },
  atlantis: { name: 'Atlantis', condition: null }, // no data, used to show the error state
}

const getWeatherIcon = (condition) => {
  switch (condition) {
    case 'sunny':
      return '☀️'
    case 'rainy':
      return '🌧️'
    case 'cloudy':
      return '☁️'
    case 'cold':
      return '🌫️'
    default:
      return '❓'
  }
}

// Conditional styling for temperature ranges
const getTemperatureColor = (temperature) => {
  if (temperature >= 32) return 'red'
  if (temperature >= 25) return 'orange'
  return 'blue'
}

function WeatherDashboard() {
  const [location, setLocation] = useState('')
  const [weather, setWeather] = useState(null)
  const [showDetails, setShowDetails] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSelect = (value) => {
    setLocation(value)
    setWeather(null)
    setError('')

    if (value === '') return // empty state

    setIsLoading(true)
    // Simulate waiting for the data
    setTimeout(() => {
      const data = weatherData[value]
      if (!data.condition) {
        setError(`Could not load the weather for ${data.name}. Please try another location.`)
      } else {
        setWeather(data)
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div>
      <h2>Weather Dashboard</h2>
      <select value={location} onChange={(e) => handleSelect(e.target.value)}>
        <option value="">-- Select Location --</option>
        <option value="melaka">Melaka</option>
        <option value="sabah">Sabah</option>
        <option value="sarawak">Sarawak</option>
        <option value="cameron">Cameron Highlands</option>
        <option value="atlantis">Atlantis (error demo)</option>
      </select>
      <label>
        <input
          type="checkbox"
          checked={showDetails}
          onChange={(e) => setShowDetails(e.target.checked)}
        />
        Show detailed forecast
      </label>

      {location === '' && <p>🗺️ No location selected. Pick one above to see the weather.</p>}

      {isLoading && <p>Loading weather...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!isLoading && weather && (
        <div>
          <h3>
            {getWeatherIcon(weather.condition)} {weather.name}
          </h3>
          <p>Condition: {weather.condition}</p>
          <p style={{ color: getTemperatureColor(weather.temperature), fontWeight: 'bold' }}>
            Temperature: {weather.temperature}°C
          </p>

          {showDetails ? (
            <div>
              <h4>3-Day Forecast</h4>
              <ul>
                {weather.forecast.map((day, index) => (
                  <li key={index}>Day {index + 1}: {day}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p><small>Tick "Show detailed forecast" to see the next 3 days.</small></p>
          )}
        </div>
      )}
    </div>
  )
}

export default WeatherDashboard
