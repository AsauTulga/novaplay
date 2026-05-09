import { useState } from 'react'
import type { FormEvent } from 'react'
import { Award, Clock, Heart, Library, Star } from 'lucide-react'
import { games } from '../data/games'
import { useStore } from '../useStore'
import { useSettings } from '../useSettings'

export function ProfilePage() {
  const { toggleLogin, updateUser, user, wishlistGames, reviews, recentlyViewedGames } = useStore()
  const { t } = useSettings()
  const [name, setName] = useState(user.name)
  const [bio, setBio] = useState(user.bio)
  const ownedGames = games.filter((game) => game.owned)
  const totalHours = ownedGames.reduce((sum, game) => sum + game.playtime, 0)
  const unlockedAchievements = ownedGames.reduce((sum, game) => sum + Math.ceil(game.achievements.length * 0.65), 0)

  const saveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    updateUser({ name: name.trim() || 'Nova Player', bio: bio.trim() || 'Ready to play.' })
  }

  return (
    <section className="page">
      <div className="profile-hero">
        <div className="avatar">NP</div>
        <div>
          <p className="eyebrow">{t('profile')}</p>
          <h1>{user.loggedIn ? user.name : 'Guest Player'}</h1>
          <p className="muted">{user.loggedIn ? user.bio : 'Login to save profile changes, reviews, and preferences.'}</p>
        </div>
        <button className="primary-button profile-login" onClick={toggleLogin}>
          {user.loggedIn ? t('logout') : t('login')}
        </button>
      </div>

      {user.loggedIn && (
        <form className="profile-form" onSubmit={saveProfile}>
          <label>
            Nickname
            <input value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <label>
            Bio
            <input value={bio} onChange={(event) => setBio(event.target.value)} />
          </label>
          <button className="primary-button" type="submit">
            {t('saveProfile')}
          </button>
        </form>
      )}

      <div className="profile-stats">
        <div>
          <Library size={22} />
          <strong>{ownedGames.length}</strong>
          <span>owned games</span>
        </div>
        <div>
          <Clock size={22} />
          <strong>{totalHours}h</strong>
          <span>playtime</span>
        </div>
        <div>
          <Award size={22} />
          <strong>{unlockedAchievements}</strong>
          <span>achievements</span>
        </div>
        <div>
          <Heart size={22} />
          <strong>{wishlistGames.length}</strong>
          <span>wishlist</span>
        </div>
      </div>

      <div className="profile-columns">
        <section className="activity-panel">
          <p className="eyebrow">{t('recentlyViewed')}</p>
          {(recentlyViewedGames.length > 0 ? recentlyViewedGames : games.slice(0, 3)).map((game) => (
            <div key={game.id} className="activity-item">
              <span>{game.title}</span>
              <strong>{game.genre}</strong>
            </div>
          ))}
        </section>
        <section className="activity-panel">
          <p className="eyebrow">My reviews</p>
          {reviews.length === 0 ? (
            <p className="muted">No reviews yet.</p>
          ) : (
            reviews.slice(0, 4).map((review) => (
              <div key={review.id} className="activity-item">
                <span>{games.find((game) => game.id === review.gameId)?.title}</span>
                <strong>
                  <Star size={15} /> {review.stars}
                </strong>
              </div>
            ))
          )}
        </section>
      </div>
    </section>
  )
}
