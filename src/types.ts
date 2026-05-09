export type Platform = 'Windows' | 'macOS' | 'Linux' | 'Steam Deck'

export type Game = {
  id: number
  slug: string
  title: string
  studio: string
  genre: string
  tags: string[]
  platforms: Platform[]
  price: number
  discount: number
  rating: number
  releaseYear: number
  players: string
  playtime: number
  owned: boolean
  wishlist: boolean
  image: string
  hero: string
  description: string
  features: string[]
  achievements: string[]
}

export type SortKey = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'
