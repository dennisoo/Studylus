import type { Messages } from '../../shared/i18n'

interface UpdateNoticeBannerProps {
  t: Messages
  kind: 'lesson' | 'item'
  version: number
  note?: string
  onMarkSeen(): void
}

/** Dismissible Werkbank banner shown inside an item when it changed after completion. */
export function UpdateNoticeBanner({ t, kind, version, note, onMarkSeen }: UpdateNoticeBannerProps) {
  return (
    <div className="content-update-banner" role="status">
      <div className="content-update-body">
        <div className="content-update-head">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="5.5" />
            <path d="M8 10.5V5.5M5.8 7.5 8 5.3l2.2 2.2" />
          </svg>
          <strong>
            {kind === 'lesson'
              ? t.contentUpdate.lessonUpdatedBadge(version)
              : t.contentUpdate.itemUpdatedBadge(version)}
          </strong>
        </div>
        <p>{note ?? (kind === 'lesson' ? t.contentUpdate.lessonUpdatedBody : t.contentUpdate.itemUpdatedBody)}</p>
      </div>
      <button type="button" className="btn btn-small" onClick={onMarkSeen}>
        {t.contentUpdate.markSeen}
      </button>
    </div>
  )
}
