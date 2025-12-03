
import './App.css'
import { useMemo, useState, useEffect } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'
import MovieModal from './components/MovieModal'
import moviesData from './data/movies'

function App() {
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [sortBy, setSortBy] = useState('popular')
  const [selected, setSelected] = useState(null)
  const [modalLoading, setModalLoading] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem('favorites')
      return new Set(raw ? JSON.parse(raw) : [])
    } catch (e) {
      return new Set()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(Array.from(favorites)))
    } catch (e) {}
  }, [favorites])

  const toggleFav = id => {
    setFavorites(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const genres = useMemo(() => {
    const set = new Set()
    moviesData.forEach(m => m.genres.forEach(g => set.add(g)))
    return ['All', ...Array.from(set).sort()]
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = moviesData.filter(m => {
      const matchesQuery = !q || m.title.toLowerCase().includes(q) || m.genres.join(' ').toLowerCase().includes(q) || String(m.year).includes(q)
      const matchesGenre = genre === 'All' || m.genres.includes(genre)
      return matchesQuery && matchesGenre
    })

    if (sortBy === 'rating') list = list.slice().sort((a, b) => b.rating - a.rating)
    else if (sortBy === 'year') list = list.slice().sort((a, b) => b.year - a.year)
    else if (sortBy === 'alpha') list = list.slice().sort((a, b) => a.title.localeCompare(b.title))

    return list
  }, [query, genre, sortBy])

  const openMovie = m => {
    setModalLoading(true)
    setSelected(null)
    // simulate small load time for details (perceived loading)
    setTimeout(() => {
      setSelected(m)
      setModalLoading(false)
    }, 260)
  }

  return (
    <div className="app">
      <div className="container">
        <Header />

        <div className="controls">
          <SearchBar query={query} setQuery={setQuery} />
          <div className="filters">
            <label>
              Genre
              <select value={genre} onChange={e => setGenre(e.target.value)}>
                {genres.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </label>
            <label>
              Sort
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="popular">Popular (default)</option>
                <option value="rating">Rating</option>
                <option value="year">Year</option>
                <option value="alpha">Title A→Z</option>
              </select>
            </label>
          </div>
        </div>

        <MovieList movies={filtered} onOpen={openMovie} favorites={favorites} onToggleFav={toggleFav} />

        {(selected || modalLoading) && (
          <MovieModal movie={selected} loading={modalLoading} onClose={() => { setSelected(null); setModalLoading(false) }} isFavorite={selected ? favorites.has(selected.id) : false} onToggleFav={toggleFav} />
        )}
      </div>
    </div>
  )
}

export default App
