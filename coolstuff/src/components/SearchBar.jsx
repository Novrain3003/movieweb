import React from 'react'

export default function SearchBar({ query, setQuery }) {
  return (
    <div className="search-bar">
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search movies, genres or year..."
        aria-label="Search movies"
      />
    </div>
  )
}
