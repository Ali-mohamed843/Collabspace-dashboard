import { ROUTES } from '@/app/routes'
import { Button, FormAlert, useSubmitFetcher } from '@/components/ui'

export function GoogleButton({ label, remember = true, next = null }) {
  const { fetcher, pending } = useSubmitFetcher()
  const error = fetcher.state === 'idle' ? fetcher.data?.formError : null

  return (
    <div className="flex flex-col gap-2">
      <fetcher.Form method="post" action={ROUTES.googleStart}>
        <input type="hidden" name="remember" value={String(remember)} />
        {next ? <input type="hidden" name="next" value={next} /> : null}
        <Button type="submit" variant="secondary" className="w-full rounded-full" disabled={pending}>
          <img src="/icons/google.svg" alt="" width="16" height="16" />
          {pending ? 'Opening Google…' : label}
        </Button>
      </fetcher.Form>
      <FormAlert>{error}</FormAlert>
    </div>
  )
}
