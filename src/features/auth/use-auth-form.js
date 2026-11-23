import { useState } from 'react'
import { emptyValues, validateFields } from '@/features/auth/auth-validation'

export function useAuthForm(rules) {
  const [values, setValues] = useState(() => emptyValues(rules))
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = validateFields(rules, values)

  const field = (name) => ({
    name,
    value: values[name],
    error: submitted || touched[name] ? errors[name] : undefined,
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
    onBlur: () => setTouched((current) => ({ ...current, [name]: true })),
  })

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault()
    setSubmitted(true)
    const firstInvalid = Object.keys(rules).find((name) => errors[name])
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus()
      return
    }
    onValid(values)
  }

  return { field, handleSubmit }
}
