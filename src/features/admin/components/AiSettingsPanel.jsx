import { Bot } from 'lucide-react'
import { Button, Card, EmptyState, FormAlert, useSubmitFetcher } from '@/components/ui'
import { SettingInput } from '@/features/admin/components/SettingInput'

export function AiSettingsPanel({ settings, canEdit }) {
  const { fetcher, pending, formError } = useSubmitFetcher()
  const saved = fetcher.state === 'idle' && fetcher.data?.ok

  if (settings.length === 0) {
    return (
      <Card>
        <EmptyState icon={Bot} title="No AI settings returned" className="py-8" />
      </Card>
    )
  }

  return (
    <Card className="max-w-3xl">
      <fetcher.Form method="post" className="flex flex-col gap-5">
        <input type="hidden" name="intent" value="ai-settings" />
        <p className="text-sm text-gray-500">
          These settings apply to Ask AI and meeting summaries for everyone.
          {canEdit ? '' : ' Only Administrators can change them.'}
        </p>
        <fieldset disabled={!canEdit} className="grid gap-5 sm:grid-cols-2">
          {settings.map((setting) => (
            <div key={setting.key} className="flex flex-col gap-1">
              <input type="hidden" name="setting_key" value={setting.key} />
              <input type="hidden" name={`type:${setting.key}`} value={setting.type} />
              <SettingInput setting={setting} />
              {setting.hint ? <p className="text-xs text-gray-500">{setting.hint}</p> : null}
            </div>
          ))}
        </fieldset>
        <FormAlert>{formError}</FormAlert>
        {saved ? <FormAlert tone="success">AI settings saved.</FormAlert> : null}
        {canEdit ? (
          <Button type="submit" disabled={pending} className="self-end">
            {pending ? 'Saving…' : 'Save settings'}
          </Button>
        ) : null}
      </fetcher.Form>
    </Card>
  )
}
