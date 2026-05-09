import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Award, Check, Download, GitCompareArrows, Heart, MessageCircle, ShieldCheck, ShoppingCart, Star, Users } from 'lucide-react'
import { games } from '../data/games'
import { formatPrice } from '../utils'
import { useStore } from '../useStore'
import { useSettings } from '../useSettings'

const defaultReviews = [
  { name: 'Aruzhan', hours: 42, text: 'Fast, polished, and surprisingly deep. The upgrade loop feels great.' },
  { name: 'Dias', hours: 18, text: 'Runs well on my setup and the art direction is the main reason I keep coming back.' },
]

export function GameDetailsPage() {
  const { slug } = useParams()
  const game = games.find((item) => item.slug === slug) ?? games[0]
  const {
    addReview,
    installProgress,
    isCompared,
    isInCart,
    isWishlisted,
    markViewed,
    reviews,
    startInstall,
    toggleCart,
    toggleCompare,
    toggleWishlist,
  } = useStore()
  const { t } = useSettings()
  const inCart = isInCart(game.id)
  const wishlisted = isWishlisted(game.id)
  const compared = isCompared(game.id)
  const progress = installProgress[game.id] ?? (game.owned ? 100 : 0)
  const [stars, setStars] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [activeTab, setActiveTab] = useState<'about' | 'achievements' | 'reviews'>('about')
  const [activeImage, setActiveImage] = useState(game.hero)
  const gameReviews = useMemo(() => reviews.filter((review) => review.gameId === game.id), [game.id, reviews])
  const gallery = useMemo(() => [game.hero, game.image, ...games.filter((item) => item.genre === game.genre && item.id !== game.id).slice(0, 2).map((item) => item.image)], [game])
  const displayedImage = gallery.includes(activeImage) ? activeImage : game.hero

  useEffect(() => {
    markViewed(game.id)
  }, [game.id, markViewed])

  const submitReview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!reviewText.trim()) {
      return
    }

    addReview({ gameId: game.id, author: 'Nova Player', stars, text: reviewText.trim() })
    setReviewText('')
    setStars(5)
  }

  return (
    <section className="page detail-page">
      <Link className="text-link back-link" to="/store">
        <ArrowLeft size={16} />
        {t('backStore')}
      </Link>

      <div className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(9, 14, 23, .96), rgba(9, 14, 23, .48)), url(${game.hero})` }}>
        <div className="detail-content">
          <p className="studio">{game.studio}</p>
          <h1>{game.title}</h1>
          <p>{game.description}</p>
          <div className="detail-actions">
            <button className="primary-button" onClick={() => (game.owned ? startInstall(game.id) : toggleCart(game.id))}>
              {game.owned ? <Download size={18} /> : <ShoppingCart size={18} />}
              {game.owned ? t('install') : inCart ? t('removeCart') : t('addCart')}
            </button>
            <button className={wishlisted ? 'secondary-button added wide-button' : 'secondary-button wide-button'} onClick={() => toggleWishlist(game.id)}>
              <Heart size={18} />
              {wishlisted ? t('wishlisted') : t('wishlist')}
            </button>
            <button className={compared ? 'secondary-button added wide-button' : 'secondary-button wide-button'} onClick={() => toggleCompare(game.id)}>
              <GitCompareArrows size={18} />
              {compared ? 'Compared' : 'Compare'}
            </button>
            <strong className="hero-price">{formatPrice(game)}</strong>
          </div>
          {game.owned && (
            <div className="install-meter">
              <span>{progress >= 100 ? 'Ready to play' : `Installing ${progress}%`}</span>
              <div>
                <i style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="gallery-panel">
        <img src={displayedImage} alt={`${game.title} screenshot`} />
        <div>
          {gallery.map((image) => (
            <button key={image} className={displayedImage === image ? 'active' : ''} onClick={() => setActiveImage(image)} aria-label="Open screenshot">
              <img src={image} alt="" />
            </button>
          ))}
        </div>
      </section>

      <div className="detail-layout">
        <aside className="detail-side">
          <img src={game.image} alt={game.title} />
          <div className="detail-stat">
            <Star size={18} />
            <span>{t('rating')}</span>
            <strong>{game.rating}/100</strong>
          </div>
          <div className="detail-stat">
            <Users size={18} />
            <span>{t('online')}</span>
            <strong>{game.players}</strong>
          </div>
        </aside>

        <div className="detail-main">
          <div className="detail-tabs">
            <button className={activeTab === 'about' ? 'active' : ''} onClick={() => setActiveTab('about')}>{t('aboutGame')}</button>
            <button className={activeTab === 'achievements' ? 'active' : ''} onClick={() => setActiveTab('achievements')}>{t('achievements')}</button>
            <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>{t('reviews')}</button>
          </div>
          {activeTab === 'about' && (
            <>
              <h2>{t('aboutGame')}</h2>
              <p className="muted">{game.description}</p>
              <div className="feature-list">
                {game.features.map((feature) => (
                  <div key={feature}>
                    <Check size={18} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <h2>{t('systemTags')}</h2>
              <div className="tag-row large-tags">
                {[game.genre, ...game.tags, ...game.platforms].map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <h2>{t('requirements')}</h2>
              <div className="requirements-grid">
                <div>
                  <ShieldCheck size={18} />
                  <span>{t('os')}</span>
                  <strong>Windows 10 / macOS 13</strong>
                </div>
                <div>
                  <ShieldCheck size={18} />
                  <span>{t('memory')}</span>
                  <strong>8 GB RAM</strong>
                </div>
                <div>
                  <ShieldCheck size={18} />
                  <span>{t('storage')}</span>
                  <strong>32 GB available</strong>
                </div>
              </div>
            </>
          )}
          {activeTab === 'achievements' && (
            <div className="achievements-grid">
              {game.achievements.map((achievement, index) => {
                const unlocked = index < Math.ceil(game.achievements.length * 0.65)
                return (
                  <div key={achievement} className={unlocked ? 'achievement unlocked' : 'achievement'}>
                    <Award size={18} />
                    <span>{achievement}</span>
                    <strong>{unlocked ? 'Unlocked' : 'Locked'}</strong>
                  </div>
                )
              })}
            </div>
          )}
          {activeTab === 'reviews' && (
            <>
              <form className="review-form" onSubmit={submitReview}>
                <label>
                  Rating
                  <select value={stars} onChange={(event) => setStars(Number(event.target.value))}>
                    {[5, 4, 3, 2, 1].map((value) => (
                      <option key={value} value={value}>
                        {value} stars
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Review
                  <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} placeholder="Write your opinion..." />
                </label>
                <button className="primary-button" type="submit">
                  Add review
                </button>
              </form>
              <div className="reviews-list">
                {gameReviews.map((review) => (
                  <article key={review.id} className="review-card">
                    <MessageCircle size={18} />
                    <div>
                      <strong>{review.author}</strong>
                      <span>{review.stars} stars</span>
                      <p>{review.text}</p>
                    </div>
                  </article>
                ))}
                {defaultReviews.map((review) => (
                  <article key={review.name} className="review-card">
                    <MessageCircle size={18} />
                    <div>
                      <strong>{review.name}</strong>
                      <span>{review.hours} hrs on record</span>
                      <p>{review.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
