import { useMemo, useState } from 'react'
import { Filter, Grid3X3, List, RotateCcw, Search } from 'lucide-react'
import { GameCard } from '../components/GameCard'
import { games, genres, platforms } from '../data/games'
import type { SortKey } from '../types'
import { sortGames } from '../utils'
import { useSettings } from '../useSettings'

export function StorePage() {
  const { t } = useSettings()
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')
  const [platform, setPlatform] = useState('All')
  const [price, setPrice] = useState('All')
  const [sortKey, setSortKey] = useState<SortKey>('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const resetFilters = () => {
    setQuery('')
    setGenre('All')
    setPlatform('All')
    setPrice('All')
    setSortKey('featured')
  }

  const filteredGames = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const matches = games.filter((game) => {
      const discountedPrice = game.price * (1 - game.discount / 100)
      const matchesQuery =
        game.title.toLowerCase().includes(normalizedQuery) ||
        game.studio.toLowerCase().includes(normalizedQuery) ||
        game.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      const matchesGenre = genre === 'All' || game.genre === genre
      const matchesPlatform = platform === 'All' || game.platforms.includes(platform as never)
      const matchesPrice =
        price === 'All' ||
        (price === 'Under $20' && discountedPrice < 20) ||
        (price === 'Discounted' && game.discount > 0)

      return matchesQuery && matchesGenre && matchesPlatform && matchesPrice
    })

    return sortGames(matches, sortKey)
  }, [genre, platform, price, query, sortKey])

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <Filter size={16} />
            {t('storeCatalog')}
          </p>
          <h1>{t('findNextGame')}</h1>
        </div>
        <div className="search-box">
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} />
        </div>
      </div>

      <div className="filters-panel">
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
          {t('platform')}
          <select value={platform} onChange={(event) => setPlatform(event.target.value)}>
            <option value="All">{t('all')}</option>
            {platforms.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          {t('price')}
          <select value={price} onChange={(event) => setPrice(event.target.value)}>
            <option value="All">{t('all')}</option>
            <option value="Under $20">{t('under20')}</option>
            <option value="Discounted">{t('discounted')}</option>
          </select>
        </label>
        <label>
          {t('sortBy')}
          <select value={sortKey} onChange={(event) => setSortKey(event.target.value as SortKey)}>
            <option value="featured">{t('featured')}</option>
            <option value="price-low">{t('priceLow')}</option>
            <option value="price-high">{t('priceHigh')}</option>
            <option value="rating">{t('topRated')}</option>
            <option value="newest">{t('newest')}</option>
          </select>
        </label>
        <div className="filter-actions">
          <button className="tool-button" onClick={resetFilters} aria-label={t('resetFilters')}>
            <RotateCcw size={17} />
          </button>
          <div className="segmented-control" aria-label={t('gridView')}>
            <button className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')} aria-label={t('gridView')}>
              <Grid3X3 size={17} />
            </button>
            <button className={viewMode === 'list' ? 'active' : ''} onClick={() => setViewMode('list')} aria-label={t('listView')}>
              <List size={17} />
            </button>
          </div>
        </div>
      </div>

      <div className="result-count">
        {filteredGames.length} {t('gamesFound')}
      </div>

      <div className={viewMode === 'grid' ? 'grid cards-grid' : 'store-list'}>
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  )
}
