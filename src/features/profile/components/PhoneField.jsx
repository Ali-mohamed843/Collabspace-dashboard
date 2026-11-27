import { useId, useState } from 'react'
import { ChevronDown, CircleHelp } from 'lucide-react'
import { CountryFlag } from '@/features/profile/components/CountryFlag'
import { PROFILE_INPUT } from '@/features/profile/components/ProfileField'
import { getPhoneCountries, joinPhone, splitPhone } from '@/features/profile/profile-selectors'
import { cx } from '@/lib/classes'

export function PhoneField({ name, defaultValue, error }) {
  const id = useId()
  const errorId = `${id}-error`
  const countries = getPhoneCountries()
  const initial = splitPhone(defaultValue)
  const [countryCode, setCountryCode] = useState(initial.country)
  const [number, setNumber] = useState(initial.number)
  const country = countries.find((candidate) => candidate.code === countryCode) ?? countries[0]

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-semibold text-gray-900">
        Phone Number
      </label>
      <input type="hidden" name={name} value={joinPhone(countryCode, number)} />
      <div
        className={cx(
          'flex h-10 items-center rounded-full border bg-surface transition-colors focus-within:ring-4',
          error
            ? 'border-danger-500 focus-within:ring-danger-50'
            : 'border-gray-300 focus-within:border-brand-500 focus-within:ring-brand-100',
        )}
      >
        <span className="relative flex h-full shrink-0 items-center gap-1.5 border-r border-gray-300 pr-2.5 pl-3">
          <CountryFlag code={country.code} />
          <ChevronDown className="size-4 text-gray-500" aria-hidden="true" />
          <select
            aria-label="Country code"
            value={countryCode}
            onChange={(event) => setCountryCode(event.target.value)}
            className="absolute inset-0 cursor-pointer rounded-l-full opacity-0"
          >
            {countries.map((option) => (
              <option key={option.code} value={option.code}>
                {option.name} (+{option.dial})
              </option>
            ))}
          </select>
        </span>
        <span className="pl-3 text-sm font-semibold text-gray-900">+{country.dial}</span>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={number}
          onChange={(event) => setNumber(event.target.value.replace(/[^\d\s-]/g, ''))}
          placeholder="(123) 456-7890"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cx(PROFILE_INPUT, 'pl-2')}
        />
        <span
          title="Choose your country, then type your number without the country code."
          className="pr-3.5"
        >
          <CircleHelp className="size-4 text-gray-400" aria-hidden="true" />
        </span>
      </div>
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
