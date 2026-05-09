import { useMemo, useState } from 'react'
import { Clock, Download, Play } from 'lucide-react'
import { games, genres } from '../data/games'
import { useSettings } from '../useSettings'
import { useStore } from '../useStore'

type LibraryPageProps = {
  ownedCount: number
}

export function LibraryPage({ ownedCount }: LibraryPageProps) {
  const { t } = useSettings()
  const { installProgress, startInstall } = useStore()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [sort, setSort] = useState<'recent' | 'hours-high' | 'hours-low'>('recent')
  const ownedGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const filtered = games.filter(
      (game) =>
        game.owned &&
        (genre === 'All' || game.genre === genre) &&
        (game.title.toLowerCase().includes(normalizedQuery) || game.studio.toLowerCase().includes(normalizedQuery)),
    )

    if (sort === 'hours-high') {
      return filtered.sort((a, b) => b.playtime - a.playtime)
    }

    if (sort === 'hours-low') {
      return filtered.sort((a, b) => a.playtime - b.playtime)
    }

    return filtered
  }, [genre, query, sort])
  const totalHours = ownedGames.reduce((sum, game) => sum + game.playtime, 0)

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <Download size={16} />
            {t('yourLibrary')}
          </p>
          <h1>{t('readyPlay')}</h1>
        </div>
        <div className="library-summary">
          <strong>{ownedCount}</strong>
          <span>{t('ownedGames')}</span>
          <strong>{totalHours}h</strong>
          <span>{t('totalPlaytime')}</span>
        </div>
      </div>

      <div className="filters-panel library-filters">
        <label>
          Search
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search library" />
        </label>
        <label>
          {t('genre')}
          <select value={genre} onChange={(event) => setGenre(event.target.value)}>
            <option value="All">{t('all')}</option>
            {genres.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select value={sort} onChange={(event) => setSort(event.target.value as typeof sort)}>
            <option value="recent">Recently added</option>
            <option value="hours-high">Most played</option>
            <option value="hours-low">Least played</option>
          </select>
        </label>
      </div>

      <div className="library-list">
        {ownedGames.map((game) => (
          <article key={game.id} className="library-row">
            <img src={game.image} alt={game.title} />
            <div>
              <p className="studio">{game.genre}</p>
              <h3>{game.title}</h3>
              <span className="muted">{game.studio}</span>
            </div>
            <div className="library-time">
              <Clock size={17} />
              {game.playtime}h {t('played')}
            </div>
            <div className="install-cell">
              <span>{installProgress[game.id] === 100 || !installProgress[game.id] ? 'Ready' : `${installProgress[game.id]}%`}</span>
              <div>
                <i style={{ width: `${installProgress[game.id] ?? 100}%` }} />
              </div>
            </div>
            <button className="primary-button small-button" onClick={() => startInstall(game.id)}>
              <Play size={17} />
              {installProgress[game.id] && installProgress[game.id] < 100 ? 'Installing' : t('play')}
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
