import { useState } from 'react'
import { emptyValues, validateFields } from '@/features/auth/auth-validation'

export function useAuthForm(rules, { initialValues, serverErrors } = {}) {
  const [values, setValues] = useState(() => ({ ...emptyValues(rules), ...initialValues }))
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submittedValues, setSubmittedValues] = useState(null)
  const errors = validateFields(rules, values)

  const serverError = (name) =>
    submittedValues && values[name] === submittedValues[name] ? serverErrors?.[name] : undefined

  const field = (name) => ({
    name,
    value: values[name],
    error: (submitted || touched[name] ? errors[name] : undefined) ?? serverError(name),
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
    setSubmittedValues(values)
    onValid(values)
  }

  return { field, handleSubmit }
}
