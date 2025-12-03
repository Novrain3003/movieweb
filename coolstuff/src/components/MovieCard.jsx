import React, { useState } from 'react'

function truncate(text, n = 120) {
  if (!text) return ''
  return text.length > n ? text.slice(0, n) + '…' : text
}

export default function MovieCard({ movie, onOpen, isFavorite, onToggleFav }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <article className="movie-card" onClick={() => onOpen(movie)}>
      <div className="poster-wrap">
        {!loaded && <div className="img-skeleton" />}
        <img
          className={`poster ${loaded ? 'is-loaded' : 'is-loading'}`}
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />

        <button
          className={`card-fav ${isFavorite ? 'active' : ''}`}
          onClick={e => {
            e.stopPropagation()
            onToggleFav(movie.id)
          }}
          aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>
      <div className="movie-info">
        <div className="meta">
          <h3>{movie.title}</h3>
          <span className="year">{movie.year}</span>
          <span className="rating">⭐ {movie.rating}</span>
        </div>
        <p className="genres">{movie.genres.join(', ')}</p>
        <p className="desc">{truncate(movie.description)}</p>
      </div>
    </article>
  )
}
