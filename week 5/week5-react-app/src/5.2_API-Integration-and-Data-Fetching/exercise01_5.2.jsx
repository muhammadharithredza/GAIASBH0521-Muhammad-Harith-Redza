// Exercise 1: News Aggregator - fetch from 3 free news APIs, turn their different formats into one shape, cache results, search and filter, handle rate limits and errors
import { useState, useEffect } from 'react'

const CACHE_MINUTES = 5

// Each source has its own URL and its own response format,
// so each one has a normalize() that turns it into { id, title, url, source, author, date }
const SOURCES = [
  {
    key: 'spaceflight',
    name: 'Spaceflight News',
    url: 'https://api.spaceflightnewsapi.net/v4/articles/?limit=15',
    normalize: (data) =>
      data.results.map((item) => ({
        id: `spaceflight-${item.id}`,
        title: item.title,
        url: item.url,
        source: 'Spaceflight News',
        author: item.news_site,
        date: item.published_at,
      })),
  },
  {
    key: 'hackernews',
    name: 'Hacker News',
    url: 'https://hn.algolia.com/api/v1/search?tags=front_page',
    normalize: (data) =>
      data.hits.map((item) => ({
        id: `hackernews-${item.objectID}`,
        title: item.title,
        url: item.url || `https://news.ycombinator.com/item?id=${item.objectID}`,
        source: 'Hacker News',
        author: item.author,
        date: item.created_at,
      })),
  },
  {
    key: 'devto',
    name: 'DEV Community',
    url: 'https://dev.to/api/articles?per_page=15',
    normalize: (data) =>
      data.map((item) => ({
        id: `devto-${item.id}`,
        title: item.title,
        url: item.url,
        source: 'DEV Community',
        author: item.user?.name,
        date: item.published_at,
      })),
  },
]

// Caching: keep each source's articles in localStorage for a few minutes to reduce API calls
const readCache = (key) => {
  try {
    const cached = JSON.parse(localStorage.getItem(`news-${key}`))
    if (cached && Date.now() - cached.savedAt < CACHE_MINUTES * 60 * 1000) {
      return cached
    }
  } catch {
    // ignore broken cache
  }
  return null
}

const writeCache = (key, articles) => {
  localStorage.setItem(`news-${key}`, JSON.stringify({ articles, savedAt: Date.now() }))
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Fetch one source, retrying once if the API says "too many requests" (429)
const fetchSource = async (source, signal, forceRefresh) => {
  if (!forceRefresh) {
    const cached = readCache(source.key)
    if (cached) return { articles: cached.articles, fromCache: true }
  }

  for (let attempt = 1; attempt <= 2; attempt++) {
    const response = await fetch(source.url, { signal })

    if (response.status === 429 && attempt === 1) {
      // Rate limited: wait a little, then try once more
      const retryAfter = Number(response.headers.get('Retry-After')) || 2
      await wait(retryAfter * 1000)
      continue
    }

    if (!response.ok) {
      throw new Error(
        response.status === 429 ? 'Rate limited, please try again later' : `HTTP ${response.status}`
      )
    }

    const data = await response.json()
    const articles = source.normalize(data)
    writeCache(source.key, articles)
    return { articles, fromCache: false }
  }
}

function NewsAggregator() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [errors, setErrors] = useState({}) // { sourceName: message }
  const [cacheInfo, setCacheInfo] = useState({}) // { sourceName: true if from cache }
  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const abortController = new AbortController()
    const forceRefresh = refreshCount > 0

    const loadAll = async () => {
      setLoading(true)
      // allSettled: one failing source does not stop the others
      const results = await Promise.allSettled(
        SOURCES.map((source) => fetchSource(source, abortController.signal, forceRefresh))
      )

      if (abortController.signal.aborted) return

      const allArticles = []
      const newErrors = {}
      const newCacheInfo = {}

      results.forEach((result, index) => {
        const name = SOURCES[index].name
        if (result.status === 'fulfilled') {
          allArticles.push(...result.value.articles)
          newCacheInfo[name] = result.value.fromCache
        } else if (result.reason.name !== 'AbortError') {
          newErrors[name] = result.reason.message
        }
      })

      // Newest first
      allArticles.sort((a, b) => new Date(b.date) - new Date(a.date))
      setArticles(allArticles)
      setErrors(newErrors)
      setCacheInfo(newCacheInfo)
      setLoading(false)
    }

    loadAll()

    return () => abortController.abort()
  }, [refreshCount])

  const filteredArticles = articles.filter((article) => {
    const matchesSearch = article.title?.toLowerCase().includes(search.toLowerCase())
    const matchesSource = sourceFilter === 'all' || article.source === sourceFilter
    return matchesSearch && matchesSource
  })

  return (
    <div>
      <h2>News Aggregator</h2>

      <div>
        <input
          type="text"
          placeholder="Search headlines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
          <option value="all">All sources</option>
          {SOURCES.map((source) => (
            <option key={source.key} value={source.name}>{source.name}</option>
          ))}
        </select>
        <button onClick={() => setRefreshCount((c) => c + 1)} disabled={loading}>
          {loading ? 'Loading...' : 'Refresh (skip cache)'}
        </button>
      </div>

      <p>
        <small>
          {Object.entries(cacheInfo)
            .map(([name, fromCache]) => `${name}: ${fromCache ? 'cached' : 'live'}`)
            .join(' | ')}
        </small>
      </p>

      {Object.entries(errors).map(([name, message]) => (
        <p key={name} style={{ color: 'red' }}>
          ⚠️ {name} failed: {message}
        </p>
      ))}

      {loading && articles.length === 0 && <p>Loading news...</p>}

      {!loading && filteredArticles.length === 0 && <p>No articles match your search.</p>}

      <p>
        Showing {filteredArticles.length} of {articles.length} articles
      </p>
      <ul>
        {filteredArticles.map((article) => (
          <li key={article.id} style={{ marginBottom: '8px' }}>
            <a href={article.url} target="_blank" rel="noreferrer">
              {article.title}
            </a>
            <br />
            <small>
              {article.source}
              {article.author && ` · ${article.author}`} · {new Date(article.date).toLocaleString()}
            </small>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NewsAggregator
