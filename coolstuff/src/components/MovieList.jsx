import React from 'react'
import MovieCard from './MovieCard'

export default function MovieList({ movies, onOpen, favorites, onToggleFav }) {
  if (!movies || movies.length === 0) {
    return <div className="empty">No movies found.</div>
  }

  return (
    <section className="movie-grid">
      {movies.map(m => (
        <MovieCard key={m.id} movie={m} onOpen={onOpen} isFavorite={favorites.has(m.id)} onToggleFav={onToggleFav} />
      ))}
    </section>
  )
}
