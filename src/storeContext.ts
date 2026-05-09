import { createContext } from 'react'
import type { Game } from './types'

export type UserReview = {
  id: string
  gameId: number
  author: string
  stars: number
  text: string
  createdAt: string
}

export type Toast = {
  id: string
  message: string
}

export type UserProfile = {
  name: string
  bio: string
  level: number
  loggedIn: boolean
}

export type StoreContextValue = {
  cartIds: number[]
  wishlistIds: number[]
  compareIds: number[]
  recentlyViewedIds: number[]
  installProgress: Record<number, number>
  reviews: UserReview[]
  toasts: Toast[]
  user: UserProfile
  cartGames: Game[]
  wishlistGames: Game[]
  compareGames: Game[]
  recentlyViewedGames: Game[]
  cartTotal: number
  toggleCart: (gameId: number) => void
  removeFromCart: (gameId: number) => void
  toggleWishlist: (gameId: number) => void
  toggleCompare: (gameId: number) => void
  markViewed: (gameId: number) => void
  startInstall: (gameId: number) => void
  addReview: (review: Omit<UserReview, 'id' | 'createdAt'>) => void
  dismissToast: (toastId: string) => void
  checkout: () => void
  updateUser: (user: Pick<UserProfile, 'name' | 'bio'>) => void
  toggleLogin: () => void
  isInCart: (gameId: number) => boolean
  isWishlisted: (gameId: number) => boolean
  isCompared: (gameId: number) => boolean
}

export const StoreContext = createContext<StoreContextValue | null>(null)
