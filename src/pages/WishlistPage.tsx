import { Heart, ShoppingCart } from 'lucide-react'
import { GameCard } from '../components/GameCard'
import { useSettings } from '../useSettings'
import { useStore } from '../useStore'

export function WishlistPage() {
  const { t } = useSettings()
  const { wishlistGames, toggleCart } = useStore()

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <Heart size={16} />
            {t('wishlist')}
          </p>
          <h1>{t('wishlist')}</h1>
        </div>
      </div>

      {wishlistGames.length === 0 ? (
        <div className="empty-state">
          <h2>{t('cartEmpty')}</h2>
          <p className="muted">Add games to wishlist from the store cards or detail pages.</p>
        </div>
      ) : (
        <>
          <div className="wishlist-actions">
            {wishlistGames.map((game) => (
              <button key={game.id} className="secondary-button wide-button" onClick={() => toggleCart(game.id)}>
                <ShoppingCart size={17} />
                {game.title}
              </button>
            ))}
          </div>
          <div className="grid cards-grid">
            {wishlistGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
