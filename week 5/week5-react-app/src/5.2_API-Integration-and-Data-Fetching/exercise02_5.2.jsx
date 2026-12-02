// Exercise 2: Weather Forecast App - current weather and 7-day forecast (Open-Meteo), geolocation, multiple cities, weather alerts, offline cache
// "Service worker simulation": a real service worker would cache responses for offline use.
// Here every successful response is saved in localStorage, and used when the network request fails.
import { useState, useEffect } from 'react'

const DEFAULT_CITIES = [
  { name: 'Kuala Lumpur', latitude: 3.139, longitude: 101.6869 },
  { name: 'George Town', latitude: 5.4141, longitude: 100.3288 },
  { name: 'Kota Kinabalu', latitude: 5.9804, longitude: 116.0735 },
]

const weatherDescriptions = {
  0: '☀️ Clear sky',
  1: '🌤️ Mainly clear',
  2: '⛅ Partly cloudy',
  3: '☁️ Overcast',
  45: '🌫️ Fog',
  48: '🌫️ Fog',
  51: '🌦️ Light drizzle',
  53: '🌦️ Drizzle',
  55: '🌧️ Heavy drizzle',
  61: '🌧️ Light rain',
  63: '🌧️ Rain',
  65: '🌧️ Heavy rain',
  80: '🌦️ Rain showers',
  81: '🌧️ Rain showers',
  82: '⛈️ Violent showers',
  95: '⛈️ Thunderstorm',
  96: '⛈️ Thunderstorm with hail',
  99: '⛈️ Thunderstorm with hail',
}

const describe = (code) => weatherDescriptions[code] || `Code ${code}`

const loadCities = () => {
  try {
    return JSON.parse(localStorage.getItem('weather-cities')) || DEFAULT_CITIES
  } catch {
    return DEFAULT_CITIES
  }
}

// Alerts and notifications based on the forecast
const getAlerts = (data) => {
  const alerts = []
  if (data.current.temperature_2m >= 33) alerts.push(`🔥 Heat alert: ${data.current.temperature_2m}°C now`)
  if (data.current.wind_speed_10m >= 40) alerts.push(`💨 Strong wind: ${data.current.wind_speed_10m} km/h`)
  data.daily.time.forEach((day, i) => {
    if (data.daily.precipitation_probability_max[i] >= 80) {
      alerts.push(`☔ ${new Date(day).toLocaleDateString('en-GB', { weekday: 'long' })}: ${data.daily.precipitation_probability_max[i]}% chance of rain`)
    }
  })
  return alerts
}

function WeatherApp() {
  const [cities, setCities] = useState(loadCities)
  const [selected, setSelected] = useState(0)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [offlineSavedAt, setOfflineSavedAt] = useState(null)
  const [cityInput, setCityInput] = useState('')
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  const city = cities[selected] || cities[0]

  // Save the city list whenever it changes
  useEffect(() => {
    localStorage.setItem('weather-cities', JSON.stringify(cities))
  }, [cities])

  // Track online / offline
  useEffect(() => {
    const goOnline = () => setIsOnline(true)
    const goOffline = () => setIsOnline(false)
    window.addEventListener('online', goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online', goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])

  // Fetch current weather and 7-day forecast whenever the city changes
  useEffect(() => {
    if (!city) return
    const abortController = new AbortController()
    const cacheKey = `weather-${city.latitude},${city.longitude}`

    const fetchWeather = async () => {
      setLoading(true)
      setError(null)
      setOfflineSavedAt(null)

      const url =
        'https://api.open-meteo.com/v1/forecast' +
        `?latitude=${city.latitude}&longitude=${city.longitude}` +
        '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code' +
        '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
        '&timezone=auto&forecast_days=7'

      try {
        const response = await fetch(url, { signal: abortController.signal })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        setWeather(data)
        localStorage.setItem(cacheKey, JSON.stringify({ data, savedAt: Date.now() }))
      } catch (err) {
        if (err.name === 'AbortError') return
        // Offline fallback: use the last saved copy for this city
        const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null')
        if (cached) {
          setWeather(cached.data)
          setOfflineSavedAt(cached.savedAt)
        } else {
          setWeather(null)
          setError(`Could not load weather: ${err.message}`)
        }
      } finally {
        if (!abortController.signal.aborted) setLoading(false)
      }
    }

    fetchWeather()
    return () => abortController.abort()
  }, [city, isOnline])

  // Geolocation integration
  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const myCity = {
          name: '📍 My Location',
          latitude: Number(position.coords.latitude.toFixed(4)),
          longitude: Number(position.coords.longitude.toFixed(4)),
        }
        const others = cities.filter((c) => c.name !== '📍 My Location')
        setCities([myCity, ...others])
        setSelected(0)
      },
      (err) => setError(`Location error: ${err.message}`)
    )
  }

  // Multiple city tracking: search a city name with the Open-Meteo geocoding API
  const addCity = async (e) => {
    e.preventDefault()
    if (!cityInput.trim()) return
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityInput)}&count=1`
      )
      const data = await response.json()
      if (!data.results || data.results.length === 0) {
        setError(`City "${cityInput}" not found.`)
        return
      }
      const found = data.results[0]
      const newCity = {
        name: `${found.name}, ${found.country}`,
        latitude: found.latitude,
        longitude: found.longitude,
      }
      if (cities.some((c) => c.name === newCity.name)) {
        setError(`${newCity.name} is already in your list.`)
        return
      }
      setCities([...cities, newCity])
      setSelected(cities.length)
      setCityInput('')
    } catch (err) {
      setError(`Could not search city: ${err.message}`)
    }
  }

  const removeCity = (index) => {
    if (cities.length === 1) return
    setCities(cities.filter((_, i) => i !== index))
    setSelected(0)
  }

  const alerts = weather ? getAlerts(weather) : []

  return (
    <div>
      <h2>Weather Forecast</h2>
      {!isOnline && <p style={{ color: 'orange' }}>🔴 You are offline.</p>}

      <div>
        {cities.map((c, index) => (
          <span key={c.name} style={{ marginRight: '6px' }}>
            <button
              onClick={() => setSelected(index)}
              style={{ fontWeight: index === selected ? 'bold' : 'normal' }}
            >
              {c.name}
            </button>
            {cities.length > 1 && (
              <button onClick={() => removeCity(index)} title="Remove city">
                ×
              </button>
            )}
          </span>
        ))}
      </div>

      <form onSubmit={addCity} style={{ marginTop: '8px' }}>
        <input
          value={cityInput}
          onChange={(e) => setCityInput(e.target.value)}
          placeholder="Add a city (e.g. Ipoh)"
        />
        <button type="submit">Add City</button>
        <button type="button" onClick={useMyLocation}>
          Use My Location
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Loading weather...</p>}

      {offlineSavedAt && (
        <p style={{ color: 'orange' }}>
          Offline mode: showing data saved at {new Date(offlineSavedAt).toLocaleString()}
        </p>
      )}

      {weather && !loading && (
        <div>
          <h3>{city.name}: now</h3>
          <p>
            {describe(weather.current.weather_code)} · {weather.current.temperature_2m}
            {weather.current_units.temperature_2m} · Humidity {weather.current.relative_humidity_2m}% ·
            Wind {weather.current.wind_speed_10m} {weather.current_units.wind_speed_10m}
          </p>

          {alerts.length > 0 && (
            <div style={{ background: '#fff3cd', padding: '8px', borderRadius: '6px' }}>
              <strong>Weather alerts</strong>
              <ul>
                {alerts.map((alert) => (
                  <li key={alert}>{alert}</li>
                ))}
              </ul>
            </div>
          )}

          <h3>7-Day Forecast</h3>
          <table border="1" cellPadding="6" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Day</th>
                <th>Weather</th>
                <th>Min</th>
                <th>Max</th>
                <th>Rain chance</th>
              </tr>
            </thead>
            <tbody>
              {weather.daily.time.map((day, i) => (
                <tr key={day}>
                  <td>{new Date(day).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</td>
                  <td>{describe(weather.daily.weather_code[i])}</td>
                  <td>{weather.daily.temperature_2m_min[i]}°C</td>
                  <td>{weather.daily.temperature_2m_max[i]}°C</td>
                  <td>{weather.daily.precipitation_probability_max[i]}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default WeatherApp
