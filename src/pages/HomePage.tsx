import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Sparkles, Trophy, Users } from 'lucide-react'
import { games } from '../data/games'
import { GameCard } from '../components/GameCard'
import { formatPrice } from '../utils'
import { useSettings } from '../useSettings'

export function HomePage() {
  const { t } = useSettings()
  const featured = games[5]
  const deals = games.filter((game) => game.discount > 0).slice(0, 4)

  return (
    <section className="page">
      <div className="hero-section" style={{ backgroundImage: `linear-gradient(90deg, rgba(9, 14, 23, .96), rgba(9, 14, 23, .55)), url(${featured.hero})` }}>
        <div className="hero-content">
          <p className="eyebrow">
            <Sparkles size={16} />
            {t('featuredRpg')}
          </p>
          <h1>{featured.title}</h1>
          <p className="hero-copy">{featured.description}</p>
          <div className="hero-actions">
            <Link className="primary-button" to={`/games/${featured.slug}`}>
              {t('viewPage')}
              <ArrowRight size={18} />
            </Link>
            <span className="hero-price">{formatPrice(featured)}</span>
          </div>
        </div>
      </div>

      <section className="section-band">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Flame size={16} />
              {t('weekendDeals')}
            </p>
            <h2>{t('specialOffers')}</h2>
          </div>
          <Link className="text-link" to="/store">
            {t('browseStore')}
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid cards-grid">
          {deals.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>

      <section className="stats-strip">
        <div>
          <Trophy size={22} />
          <strong>8</strong>
          <span>{t('curatedTitles')}</span>
        </div>
        <div>
          <strong>4</strong>
          <span>{t('fullPages')}</span>
        </div>
        <div>
          <Users size={22} />
          <strong>244K</strong>
          <span>{t('activePlayers')}</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>{t('typescriptMock')}</span>
        </div>
      </section>
    </section>
  )
}
