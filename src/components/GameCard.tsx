import { Link } from 'react-router-dom'
import { GitCompareArrows, Heart, MonitorPlay, ShoppingCart, Star } from 'lucide-react'
import type { Game } from '../types'
import { formatPrice } from '../utils'
import { useStore } from '../useStore'
import { useSettings } from '../useSettings'

type GameCardProps = {
  game: Game
}

export function GameCard({ game }: GameCardProps) {
  const { isCompared, isInCart, isWishlisted, toggleCart, toggleCompare, toggleWishlist } = useStore()
  const { t } = useSettings()
  const inCart = isInCart(game.id)
  const wishlisted = isWishlisted(game.id)

  return (
    <article className="game-card">
      <Link to={`/games/${game.slug}`} className="game-cover-link" aria-label={`Open ${game.title}`}>
        <img src={game.image} alt={game.title} className="game-cover" />
      </Link>
      <div className="game-card-body">
        <div className="game-card-title-row">
          <div>
            <p className="studio">{game.studio}</p>
            <h3>{game.title}</h3>
          </div>
          <button
            className={wishlisted ? 'icon-button active' : 'icon-button'}
            onClick={() => toggleWishlist(game.id)}
            aria-label={wishlisted ? t('removeWishlist') : t('addWishlist')}
          >
            <Heart size={18} />
          </button>
        </div>
        <div className="tag-row">
          {game.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="game-meta">
          <span>
            <Star size={16} />
            {game.rating}
          </span>
          <span>
            <MonitorPlay size={16} />
            {game.platforms[0]}
          </span>
        </div>
        <div className="price-row">
          {game.discount > 0 && <span className="discount">-{game.discount}%</span>}
          <strong>{formatPrice(game)}</strong>
        </div>
        <div className="game-actions">
          <button className={isCompared(game.id) ? 'secondary-button added' : 'secondary-button'} onClick={() => toggleCompare(game.id)}>
            <GitCompareArrows size={16} />
            {isCompared(game.id) ? 'Compared' : 'Compare'}
          </button>
          {!game.owned && (
            <button className={inCart ? 'secondary-button added' : 'secondary-button'} onClick={() => toggleCart(game.id)}>
              <ShoppingCart size={16} />
              {inCart ? t('inCart') : t('addCart')}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
