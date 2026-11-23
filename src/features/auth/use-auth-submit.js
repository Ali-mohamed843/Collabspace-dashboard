import { useActionData, useNavigation, useSubmit } from 'react-router'

export function useAuthSubmit() {
  const submit = useSubmit()
  const navigation = useNavigation()
  const result = useActionData()

  const send = (values) => submit(values, { method: 'post', encType: 'application/json' })

  return {
    send,
    result,
    pending: navigation.state !== 'idle' && Boolean(navigation.formMethod),
  }
}
