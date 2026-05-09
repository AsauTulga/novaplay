import type { Game, SortKey } from './types'

export function formatPrice(game: Pick<Game, 'price' | 'discount'>): string {
  if (game.price === 0) {
    return 'Free'
  }

  const finalPrice = game.price * (1 - game.discount / 100)
  return `$${finalPrice.toFixed(2)}`
}

export function sortGames(games: Game[], sortKey: SortKey): Game[] {
  const sorted = [...games]

  switch (sortKey) {
    case 'price-low':
      return sorted.sort((a, b) => a.price * (1 - a.discount / 100) - b.price * (1 - b.discount / 100))
    case 'price-high':
      return sorted.sort((a, b) => b.price * (1 - b.discount / 100) - a.price * (1 - a.discount / 100))
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'newest':
      return sorted.sort((a, b) => b.releaseYear - a.releaseYear)
    case 'featured':
    default:
      return sorted.sort((a, b) => b.rating + b.discount - (a.rating + a.discount))
  }
}
