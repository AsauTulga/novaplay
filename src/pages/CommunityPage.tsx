import { MessageSquare, Radio, Users } from 'lucide-react'
import { games } from '../data/games'
import { useSettings } from '../useSettings'

const posts = [
  {
    author: 'Aruzhan',
    title: 'Best racing setup for Neon Drift',
    comments: 42,
  },
  {
    author: 'Dias',
    title: 'Atlas Below faction guide for new players',
    comments: 31,
  },
  {
    author: 'Mira',
    title: 'Signal Room puzzle hints without spoilers',
    comments: 18,
  },
]

export function CommunityPage() {
  const { t } = useSettings()

  return (
    <section className="page">
      <div className="store-header">
        <div>
          <p className="eyebrow">
            <Users size={16} />
            {t('communityHub')}
          </p>
          <h1>{t('playersTalking')}</h1>
        </div>
      </div>

      <div className="community-layout">
        <section className="discussion-list">
          {posts.map((post) => (
            <article key={post.title} className="discussion-row">
              <MessageSquare size={20} />
              <div>
                <h3>{post.title}</h3>
                <p className="muted">
                  {t('startedBy')} {post.author}
                </p>
              </div>
              <strong>{post.comments}</strong>
            </article>
          ))}
        </section>

        <aside className="activity-panel">
          <p className="eyebrow">
            <Radio size={16} />
            {t('liveActivity')}
          </p>
          {games.slice(0, 5).map((game) => (
            <div key={game.id} className="activity-item">
              <span>{game.title}</span>
              <strong>{game.players}</strong>
            </div>
          ))}
        </aside>
      </div>
    </section>
  )
}
