import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole } from 'lucide-react'
import { IconButton, TextField } from '@/components/ui'

export function PasswordField(props) {
  const [visible, setVisible] = useState(false)

  return (
    <TextField
      label="Password"
      icon={LockKeyhole}
      type={visible ? 'text' : 'password'}
      placeholder="Password"
      trailing={
        <IconButton
          label={visible ? 'Hide password' : 'Show password'}
          icon={visible ? EyeOff : Eye}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        />
      }
      {...props}
    />
  )
}
