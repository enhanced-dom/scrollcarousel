import { withReactAdapter } from '@enhanced-dom/react'
import { CheckboxWebComponent, type CheckboxWebComponentAttributes } from '@enhanced-dom/checkbox'
import { InputHTMLAttributes } from 'react'

declare type CheckboxComponentProps = Omit<CheckboxWebComponentAttributes, 'value'> &
  Omit<InputHTMLAttributes<CheckboxWebComponentAttributes>, 'type' | 'value' | 'role' | 'aria-disabled' | 'aria-checked'> & {
    value?: string | null
  }

export const Checkbox = withReactAdapter<CheckboxWebComponent, never[], typeof CheckboxWebComponent, CheckboxComponentProps>({
  type: CheckboxWebComponent,
})
