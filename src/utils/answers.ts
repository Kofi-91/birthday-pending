import type { Question } from '../types/birthday'

export type Answers = Record<string, string | string[]>
export function validate(q: Question, value?: string | string[]) {
  if (value === undefined || (typeof value === 'string' ? !value.trim() : !value.length)) {
    return q.required ? 'Please answer this question to continue.' : ''
  }
  if (q.type === 'text') return typeof value === 'string' && value.length <= q.maxLength ? '' : 'Please shorten your answer.'
  const selected = Array.isArray(value) ? value : [value]
  return (q.type === 'multiple') === Array.isArray(value) && selected.every(item => q.options.includes(item))
    ? '' : 'Please choose from the available options.'
}
export function readable(value?: string | string[]) {
  return (Array.isArray(value) ? value.join(', ') : value?.trim()) || 'Skipped'
}
