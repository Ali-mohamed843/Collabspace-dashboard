import { SelectField, TextField } from '@/components/ui'

const BOOLEAN_OPTIONS = [
  { value: 'true', label: 'On' },
  { value: 'false', label: 'Off' },
]

export function SettingInput({ setting }) {
  const name = `setting:${setting.key}`
  if (setting.type === 'boolean') {
    return (
      <SelectField
        label={setting.label}
        name={name}
        options={BOOLEAN_OPTIONS}
        defaultValue={setting.value === 'true' ? 'true' : 'false'}
      />
    )
  }
  const isTemperature = setting.key === 'ai_temperature'
  return (
    <TextField
      label={setting.label}
      name={name}
      type={setting.type}
      step={setting.type === 'number' ? 'any' : undefined}
      min={isTemperature ? 0 : undefined}
      max={isTemperature ? 1 : undefined}
      defaultValue={setting.value}
    />
  )
}
