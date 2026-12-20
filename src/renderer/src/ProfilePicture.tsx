import type { Messages } from '../../shared/i18n'
import type { Profile } from '../../shared/progress'
import { Avatar, AVATAR_NAMES } from './art'
import { ModalDialog } from './ModalDialog'
import { readPicture } from './picture'

const BACKGROUNDS = {
  blue: '#2f6f8f',
  teal: '#2c8f86',
  green: '#4f8f3a',
  yellow: '#e0a92e',
  orange: '#d9763a',
  red: '#b84a52',
  pink: '#d98bab',
  purple: '#6a4bb8',
  light: '#e6e9e9',
  dark: '#2a2d2e'
} as const

interface PictureProps {
  profile: Profile | undefined
}

/** A chosen figure comes first, so the learner's own picture is kept while trying them out. */
export function ProfilePicture({ profile = {} }: PictureProps) {
  return (
    <span className="picture" style={{ background: profile.background ?? BACKGROUNDS.blue }}>
      {profile.picture && !profile.avatar ? <img src={profile.picture} alt="" /> : <Avatar name={profile.avatar} />}
    </span>
  )
}

interface PictureDialogProps extends PictureProps {
  t: Messages
  onSave(profile: Profile): void
  onClose(): void
}

export function PictureDialog({ t, profile = {}, onSave, onClose }: PictureDialogProps) {
  const { picture, background = BACKGROUNDS.blue } = profile
  const showsOwn = Boolean(picture) && !profile.avatar

  async function choosePicture(file: File | undefined) {
    if (!file) return
    // A file that is no picture leaves the old one in place.
    const next = await readPicture(file).catch(() => undefined)
    if (next) onSave({ picture: next, avatar: undefined })
  }

  return (
    <ModalDialog title={t.picture.title} closeLabel={t.ranks.close} onClose={onClose}>
      <div className="picture-choices" role="group" aria-label={t.picture.title}>
        {AVATAR_NAMES.map((name) => (
          <button
            key={name}
            type="button"
            aria-label={t.picture.avatars[name]}
            aria-pressed={!showsOwn && (profile.avatar ?? 'editor') === name}
            onClick={() => onSave({ avatar: name })}
          >
            <ProfilePicture profile={{ avatar: name, background }} />
          </button>
        ))}
        {picture && (
          <button
            type="button"
            aria-label={t.picture.own}
            aria-pressed={showsOwn}
            onClick={() => onSave({ avatar: undefined })}
          >
            <ProfilePicture profile={{ picture, background }} />
          </button>
        )}
      </div>
      <label className="btn picture-file">
        {t.picture.choose}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(event) => {
            void choosePicture(event.target.files?.[0])
            event.target.value = ''
          }}
        />
      </label>

      <h3>{t.picture.background}</h3>
      <div className="picture-colors" role="group" aria-label={t.picture.background}>
        {Object.entries(BACKGROUNDS).map(([name, color]) => (
          <button
            key={name}
            type="button"
            style={{ background: color }}
            aria-label={t.picture.colors[name as keyof typeof BACKGROUNDS]}
            aria-pressed={background === color}
            onClick={() => onSave({ background: color })}
          />
        ))}
      </div>
      <p className="modal-note">{t.picture.backgroundNote}</p>
    </ModalDialog>
  )
}
