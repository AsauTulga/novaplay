import { Link } from 'react-router-dom'
import { useState } from 'react'
import { ShoppingCart, Trash2 } from 'lucide-react'
import { useStore } from '../useStore'
import { formatPrice } from '../utils'
import { useSettings } from '../useSettings'

export function CartPage() {
  const { cartGames, cartTotal, checkout, removeFromCart } = useStore()
  const { t } = useSettings()
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <ShoppingCart size={16} />
            {t('shoppingCart')}
          </p>
          <h1>{t('yourCart')}</h1>
        </div>
        <div className="cart-summary">
          <span>{t('total')}</span>
          <strong>${cartTotal.toFixed(2)}</strong>
        </div>
      </div>

      {cartGames.length === 0 ? (
        <div className="empty-state">
          <h2>{t('cartEmpty')}</h2>
          <p className="muted">{t('cartEmptyText')}</p>
          <Link className="primary-button" to="/store">
            {t('browseStore')}
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {cartGames.map((game) => (
              <article key={game.id} className="cart-row">
                <img src={game.image} alt={game.title} />
                <div>
                  <p className="studio">{game.genre}</p>
                  <h3>{game.title}</h3>
                  <span className="muted">{game.studio}</span>
                </div>
                <strong>{formatPrice(game)}</strong>
                <button className="icon-button" onClick={() => removeFromCart(game.id)} aria-label={`${t('removeCart')} ${game.title}`}>
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>

          <aside className="checkout-panel">
            <h2>{t('orderSummary')}</h2>
            <div className="checkout-line">
              <span>{t('items')}</span>
              <strong>{cartGames.length}</strong>
            </div>
            <div className="checkout-line">
              <span>{t('estimatedTotal')}</span>
              <strong>${cartTotal.toFixed(2)}</strong>
            </div>
            <button className="primary-button checkout-button" onClick={() => setIsCheckoutOpen(true)}>
              {t('payment')}
            </button>
          </aside>
        </div>
      )}
      {isCheckoutOpen && (
        <div className="modal-backdrop" role="presentation">
          <div className="checkout-modal" role="dialog" aria-modal="true" aria-label={t('orderSummary')}>
            <h2>{t('orderSummary')}</h2>
            <p className="muted">
              {cartGames.length} {t('items')} · ${cartTotal.toFixed(2)}
            </p>
            <div className="payment-methods">
              <label>
                <input type="radio" name="payment" defaultChecked />
                Nova Wallet
              </label>
              <label>
                <input type="radio" name="payment" />
                Bank card
              </label>
            </div>
            <div className="modal-actions">
              <button className="secondary-button wide-button" onClick={() => setIsCheckoutOpen(false)}>
                {t('cancel')}
              </button>
              <button
                className="primary-button"
                onClick={() => {
                  checkout()
                  setIsCheckoutOpen(false)
                }}
              >
                {t('checkoutConfirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
