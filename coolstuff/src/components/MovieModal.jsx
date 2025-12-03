import React from 'react'

export default function MovieModal({ movie, onClose, isFavorite, onToggleFav, loading }) {
  if (!movie && !loading) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal-body">
          {loading ? (
            <div className="modal-skeleton">
              <div className="modal-poster-skel" />
              <div className="modal-info-skel">
                <div className="skel title" />
                <div className="skel meta" />
                <div className="skel para" />
                <div className="skel para short" />
                <div className="skel actions" />
              </div>
            </div>
          ) : (
            <>
              <img className="modal-poster" src={movie.poster} alt={`${movie.title} poster`} />
              <div className="modal-info">
                <h2>{movie.title} <span className="modal-year">({movie.year})</span></h2>
                <p className="modal-meta">Rating: <strong>{movie.rating}</strong> • {movie.genres.join(', ')}</p>
                <p className="modal-desc">{movie.description}</p>
                <div className="modal-actions">
                  <button className={`fav-btn ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFav(movie.id)}>
                    {isFavorite ? '★ Favorited' : '☆ Add to favorites'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
