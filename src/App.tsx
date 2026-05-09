import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Gamepad2, GitCompareArrows, Heart, Languages, Library, Moon, Search, ShoppingBag, ShoppingCart, Sun, User, Users, X } from 'lucide-react'
import { games } from './data/games'
import { GameCard } from './components/GameCard'
import { HomePage } from './pages/HomePage'
import { StorePage } from './pages/StorePage'
import { GameDetailsPage } from './pages/GameDetailsPage'
import { LibraryPage } from './pages/LibraryPage'
import { CommunityPage } from './pages/CommunityPage'
import { CartPage } from './pages/CartPage'
import { WishlistPage } from './pages/WishlistPage'
import { ComparePage } from './pages/ComparePage'
import { ProfilePage } from './pages/ProfilePage'
import { useStore } from './useStore'
import { useSettings } from './useSettings'
import { languageLabels } from './translations'
import './App.css'

function App() {
  const ownedCount = games.filter((game) => game.owned).length
  const { cartIds, dismissToast, toasts, user } = useStore()
  const { language, setLanguage, theme, toggleTheme, t } = useSettings()

  return (
    <div className="app-shell">
      <ScrollToTop />
      <header className="topbar">
        <div className="topbar-main">
          <NavLink className="brand" to="/">
            <span className="brand-mark">
              <Gamepad2 size={22} />
            </span>
            <span>NovaPlay</span>
          </NavLink>

          <div className="top-actions">
            <NavLink className="quick-search" to="/store">
              <Search size={18} />
              <span>{t('searchGames')}</span>
            </NavLink>
            <label className="language-switcher" aria-label={t('language')}>
              <Languages size={17} />
              <select value={language} onChange={(event) => setLanguage(event.target.value as typeof language)}>
                {Object.entries(languageLabels).map(([code, label]) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <button className="cart-link" onClick={toggleTheme} aria-label={theme === 'dark' ? t('lightTheme') : t('darkTheme')}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <NavLink className="cart-link" to="/cart" aria-label={t('cart')}>
              <ShoppingCart size={18} />
              {cartIds.length > 0 && <span>{cartIds.length}</span>}
            </NavLink>
            <NavLink className="user-chip" to="/profile">
              <span>{user.name.slice(0, 2).toUpperCase()}</span>
              <strong>{user.loggedIn ? user.name : 'Guest'}</strong>
            </NavLink>
          </div>
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/store">
            <ShoppingBag size={18} />
            {t('store')}
          </NavLink>
          <NavLink to="/library">
            <Library size={18} />
            {t('library')}
          </NavLink>
          <NavLink to="/community">
            <Users size={18} />
            {t('community')}
          </NavLink>
          <NavLink to="/wishlist">
            <Heart size={18} />
            {t('wishlist')}
          </NavLink>
          <NavLink to="/compare">
            <GitCompareArrows size={18} />
            {t('compare')}
          </NavLink>
          <NavLink to="/profile">
            <User size={18} />
            {t('profile')}
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/games/:slug" element={<GameDetailsPage />} />
          <Route path="/library" element={<LibraryPage ownedCount={ownedCount} />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route
            path="*"
            element={
              <section className="page narrow-page">
                <p className="eyebrow">404</p>
                <h1>{t('pageNotFound')}</h1>
                <p className="muted">{t('routeMissing')}</p>
                <div className="grid cards-grid compact-grid">
                  {games.slice(0, 3).map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </section>
            }
          />
        </Routes>
      </main>
      <div className="toast-stack">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast">
            <span>{toast.message}</span>
            <button onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname])

  return null
}

export default App
