import { Link } from 'react-router-dom'
import { GitCompareArrows, Star, Trash2 } from 'lucide-react'
import { useStore } from '../useStore'
import { formatPrice } from '../utils'

export function ComparePage() {
  const { compareGames, toggleCompare } = useStore()

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <GitCompareArrows size={16} />
            Compare
          </p>
          <h1>Compare games</h1>
        </div>
      </div>

      {compareGames.length === 0 ? (
        <div className="empty-state">
          <h2>No games selected</h2>
          <p className="muted">Open game detail pages and add up to three games to comparison.</p>
          <Link className="primary-button" to="/store">
            Browse store
          </Link>
        </div>
      ) : (
        <div className="compare-table">
          <div className="compare-row compare-head">
            <span>Game</span>
            {compareGames.map((game) => (
              <strong key={game.id}>{game.title}</strong>
            ))}
          </div>
          <div className="compare-row">
            <span>Image</span>
            {compareGames.map((game) => (
              <img key={game.id} src={game.image} alt={game.title} />
            ))}
          </div>
          <div className="compare-row">
            <span>Price</span>
            {compareGames.map((game) => (
              <strong key={game.id}>{formatPrice(game)}</strong>
            ))}
          </div>
          <div className="compare-row">
            <span>Rating</span>
            {compareGames.map((game) => (
              <strong key={game.id}>
                <Star size={15} /> {game.rating}
              </strong>
            ))}
          </div>
          <div className="compare-row">
            <span>Genre</span>
            {compareGames.map((game) => (
              <strong key={game.id}>{game.genre}</strong>
            ))}
          </div>
          <div className="compare-row">
            <span>Platforms</span>
            {compareGames.map((game) => (
              <strong key={game.id}>{game.platforms.join(', ')}</strong>
            ))}
          </div>
          <div className="compare-row">
            <span>Remove</span>
            {compareGames.map((game) => (
              <button key={game.id} className="icon-button" onClick={() => toggleCompare(game.id)} aria-label={`Remove ${game.title}`}>
                <Trash2 size={18} />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
