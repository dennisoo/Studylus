import type { Messages } from '../../shared/i18n'
import { LEVELS, levelOf, RANK_XP, RANKS } from '../../shared/ranks'
import { Icon, RankBadge } from './art'
import { ModalDialog } from './ModalDialog'

interface LevelButtonProps {
  t: Messages
  xp: number
  size?: number
  /** Also says how much is missing for the next level. */
  detailed?: boolean
  onClick(): void
}

export function LevelButton({ t, xp, size = 28, detailed = false, onClick }: LevelButtonProps) {
  const { id, next, share } = levelOf(xp)
  const name = t.ranks.levels[id]
  return (
    <button
      type="button"
      className={detailed ? 'level-btn is-detailed' : 'level-btn'}
      aria-label={t.ranks.levelLabel(name)}
      aria-haspopup="dialog"
      onClick={onClick}
    >
      <Icon name={id} size={size} />
      <span className="level-text">
        <span>{name}</span>
        {detailed && next && <small>{t.ranks.xpToNext(next.from - xp, t.ranks.levels[next.id])}</small>}
        <span className="meter" aria-hidden="true">
          <span style={{ width: `${share * 100}%` }} />
        </span>
      </span>
    </button>
  )
}

export function LevelsDialog({ t, xp, onClose }: { t: Messages; xp: number; onClose(): void }) {
  const current = levelOf(xp).index
  return (
    <ModalDialog title={t.ranks.title} closeLabel={t.ranks.close} onClose={onClose}>
      <ol className="level-list">
        {LEVELS.map(({ id, from }, index) => (
          <li
            key={id}
            className={index === current ? 'is-current' : index > current ? 'is-later' : undefined}
            aria-current={index === current ? 'step' : undefined}
          >
            <Icon name={id} size={44} />
            <strong>{t.ranks.levels[id]}</strong>
            <small>{t.ranks.xp(from)}</small>
          </li>
        ))}
      </ol>
      <p className="modal-note">{t.ranks.intro}</p>
      <ul className="rank-rules">
        {RANKS.toReversed().map((rank) => (
          <li key={rank}>
            <RankBadge rank={rank} size={46} label={t.ranks.label(rank)} />
            <span>{t.ranks.rules[rank]}</span>
            <small>{RANK_XP[rank] > 0 && t.ranks.xp(RANK_XP[rank])}</small>
          </li>
        ))}
      </ul>
      <p className="modal-note">{t.ranks.slipNote}</p>
    </ModalDialog>
  )
}
