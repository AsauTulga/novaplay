import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { games } from './data/games'
import type { Game } from './types'
import { StoreContext, type StoreContextValue, type Toast, type UserProfile, type UserReview } from './storeContext'

const initialWishlist = games.filter((game) => game.wishlist).map((game) => game.id)

function readIds(key: string, fallback: number[]): number[] {
  const saved = window.localStorage.getItem(key)

  if (!saved) {
    return fallback
  }

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : fallback
  } catch {
    return fallback
  }
}

function readRecord(key: string): Record<number, number> {
  const saved = window.localStorage.getItem(key)

  if (!saved) {
    return {}
  }

  try {
    const parsed = JSON.parse(saved)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function readReviews(): UserReview[] {
  const saved = window.localStorage.getItem('novaplay-reviews')

  if (!saved) {
    return []
  }

  try {
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function readUser(): UserProfile {
  const fallback: UserProfile = {
    name: 'Nova Player',
    bio: 'Level 24 collector, strategy enjoyer, weekend achievement hunter.',
    level: 24,
    loggedIn: true,
  }
  const saved = window.localStorage.getItem('novaplay-user')

  if (!saved) {
    return fallback
  }

  try {
    return { ...fallback, ...JSON.parse(saved) }
  } catch {
    return fallback
  }
}

function getFinalPrice(game: Game) {
  return game.price * (1 - game.discount / 100)
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartIds, setCartIds] = useState<number[]>(() => readIds('novaplay-cart', []))
  const [wishlistIds, setWishlistIds] = useState<number[]>(() => readIds('novaplay-wishlist', initialWishlist))
  const [compareIds, setCompareIds] = useState<number[]>(() => readIds('novaplay-compare', []))
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<number[]>(() => readIds('novaplay-recent', []))
  const [installProgress, setInstallProgress] = useState<Record<number, number>>(() => readRecord('novaplay-install'))
  const [reviews, setReviews] = useState<UserReview[]>(readReviews)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [user, setUser] = useState<UserProfile>(readUser)

  const notify = useCallback((message: string) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message }].slice(-3))
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 2600)
  }, [])

  useEffect(() => {
    window.localStorage.setItem('novaplay-cart', JSON.stringify(cartIds))
  }, [cartIds])

  useEffect(() => {
    window.localStorage.setItem('novaplay-wishlist', JSON.stringify(wishlistIds))
  }, [wishlistIds])

  useEffect(() => {
    window.localStorage.setItem('novaplay-compare', JSON.stringify(compareIds))
  }, [compareIds])

  useEffect(() => {
    window.localStorage.setItem('novaplay-recent', JSON.stringify(recentlyViewedIds))
  }, [recentlyViewedIds])

  useEffect(() => {
    window.localStorage.setItem('novaplay-install', JSON.stringify(installProgress))
  }, [installProgress])

  useEffect(() => {
    window.localStorage.setItem('novaplay-reviews', JSON.stringify(reviews))
  }, [reviews])

  useEffect(() => {
    window.localStorage.setItem('novaplay-user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    const installing = Object.entries(installProgress).filter(([, progress]) => progress > 0 && progress < 100)

    if (installing.length === 0) {
      return
    }

    const timer = window.setInterval(() => {
      setInstallProgress((current) => {
        const next = { ...current }
        for (const [gameId, progress] of Object.entries(current)) {
          if (progress > 0 && progress < 100) {
            next[Number(gameId)] = Math.min(100, progress + 8)
          }
        }
        return next
      })
    }, 700)

    return () => window.clearInterval(timer)
  }, [installProgress])

  const toggleCart = useCallback(
    (gameId: number) =>
      setCartIds((current) => {
        const inCart = current.includes(gameId)
        notify(inCart ? 'Removed from cart' : 'Added to cart')
        return inCart ? current.filter((id) => id !== gameId) : [...current, gameId]
      }),
    [notify],
  )
  const removeFromCart = useCallback(
    (gameId: number) => {
      setCartIds((current) => current.filter((id) => id !== gameId))
      notify('Removed from cart')
    },
    [notify],
  )
  const toggleWishlist = useCallback(
    (gameId: number) =>
      setWishlistIds((current) => {
        const inWishlist = current.includes(gameId)
        notify(inWishlist ? 'Removed from wishlist' : 'Added to wishlist')
        return inWishlist ? current.filter((id) => id !== gameId) : [...current, gameId]
      }),
    [notify],
  )
  const toggleCompare = useCallback(
    (gameId: number) =>
      setCompareIds((current) => {
        if (current.includes(gameId)) {
          notify('Removed from compare')
          return current.filter((id) => id !== gameId)
        }

        notify('Added to compare')
        return [...current, gameId].slice(-3)
      }),
    [notify],
  )
  const markViewed = useCallback(
    (gameId: number) => setRecentlyViewedIds((current) => [gameId, ...current.filter((id) => id !== gameId)].slice(0, 5)),
    [],
  )
  const startInstall = useCallback(
    (gameId: number) => {
      setInstallProgress((current) => ({ ...current, [gameId]: current[gameId] === 100 ? 100 : 5 }))
      notify('Install started')
    },
    [notify],
  )
  const addReview = useCallback(
    (review: Omit<UserReview, 'id' | 'createdAt'>) => {
      setReviews((current) => [
        {
          ...review,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        },
        ...current,
      ])
      notify('Review saved')
    },
    [notify],
  )
  const dismissToast = useCallback((toastId: string) => setToasts((current) => current.filter((toast) => toast.id !== toastId)), [])
  const checkout = useCallback(() => {
    setCartIds([])
    notify('Purchase completed')
  }, [notify])
  const updateUser = useCallback(
    (profile: Pick<UserProfile, 'name' | 'bio'>) => {
      setUser((current) => ({ ...current, ...profile }))
      notify('Profile saved')
    },
    [notify],
  )
  const toggleLogin = useCallback(() => {
    setUser((current) => ({ ...current, loggedIn: !current.loggedIn }))
    notify('Profile status updated')
  }, [notify])

  const value = useMemo<StoreContextValue>(() => {
    const cartGames = games.filter((game) => cartIds.includes(game.id))
    const wishlistGames = games.filter((game) => wishlistIds.includes(game.id))
    const compareGames = games.filter((game) => compareIds.includes(game.id))
    const recentlyViewedGames = recentlyViewedIds
      .map((id) => games.find((game) => game.id === id))
      .filter((game): game is Game => Boolean(game))

    return {
      cartIds,
      wishlistIds,
      compareIds,
      recentlyViewedIds,
      installProgress,
      reviews,
      toasts,
      user,
      cartGames,
      wishlistGames,
      compareGames,
      recentlyViewedGames,
      cartTotal: cartGames.reduce((sum, game) => sum + getFinalPrice(game), 0),
      toggleCart,
      removeFromCart,
      toggleWishlist,
      toggleCompare,
      markViewed,
      startInstall,
      addReview,
      dismissToast,
      checkout,
      updateUser,
      toggleLogin,
      isInCart: (gameId) => cartIds.includes(gameId),
      isWishlisted: (gameId) => wishlistIds.includes(gameId),
      isCompared: (gameId) => compareIds.includes(gameId),
    }
  }, [
    addReview,
    cartIds,
    compareIds,
    installProgress,
    markViewed,
    dismissToast,
    checkout,
    recentlyViewedIds,
    removeFromCart,
    reviews,
    startInstall,
    toggleCart,
    toggleCompare,
    toggleWishlist,
    toasts,
    updateUser,
    toggleLogin,
    user,
    wishlistIds,
  ])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
