import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { PROFILE_INPUT, ProfileField } from '@/features/profile/components/ProfileField'

export function PasswordField({ label, name, placeholder, autoComplete, error, className }) {
  const [visible, setVisible] = useState(false)

  return (
    <ProfileField label={label} icon={LockKeyhole} error={error} className={className}>
      {(field) => (
        <>
          <input
            {...field}
            type={visible ? 'text' : 'password'}
            name={name}
            placeholder={placeholder}
            autoComplete={autoComplete}
            className={PROFILE_INPUT}
          />
          <button
            type="button"
            onClick={() => setVisible((current) => !current)}
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="-mr-1.5 grid size-7 shrink-0 place-items-center rounded-full text-gray-500 hover:bg-gray-100"
          >
            {visible ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </>
      )}
    </ProfileField>
  )
}
