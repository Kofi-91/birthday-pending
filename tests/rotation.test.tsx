import { afterEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '../src/App'
import { birthdays } from '../src/config/birthdays'
import { site } from '../src/config/site'
import { sister } from '../src/config/sister'
import { selectBirthday } from '../src/utils/dates'
import { sendAnswers } from '../src/services/submissions'

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

it('rotates the configured calendar at London midnight every December', () => {
  expect(site.timezone).toBe('Europe/London')
  for (const year of [2026, 2027]) {
    for (const day of [15, 16, 17, 18, 19, 20, 21]) {
      const midnight = Date.UTC(year, 11, day)
      const id = day === 15 ? 'ella' : day === 21 ? 'pip-demo' : 'sister'
      for (const now of [midnight, midnight + 86_399_999]) {
        const active = selectBirthday(birthdays, now, site.timezone)
        expect(active).toMatchObject({ profile: { id }, today: day === 15 || day === 20 })
        if (id === 'sister') expect(active?.target).toBe(Date.UTC(year, 11, 20))
        if (day === 21) expect(active?.occurrence).toBe((year + 1) + '-06-08')
      }
    }
  }
})

function openAt(day: number) {
  vi.useFakeTimers()
  vi.setSystemTime(Date.UTC(2026, 11, day, 23, 59, 59))
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  return render(<App />).container.querySelector<HTMLElement>('.site')!
}

it('replaces the theme and clears the open questionnaire when Ella’s day ends', () => {
  const root = openAt(15)
  expect(root.dataset.decoration).toBe('hearts')
  fireEvent.click(screen.getByText('Begin questionnaire'))
  fireEvent.click(screen.getAllByRole('radio')[0])
  fireEvent.click(screen.getByText('Next'))
  act(() => vi.advanceTimersByTime(1000))
  expect(root.dataset.decoration).toBe('theatre')
  expect(root.style.getPropertyValue('--background')).toBe('#17130E')
  expect(screen.getByRole('timer', { name: 'Until Opening Night' })).toBeTruthy()
  expect(screen.queryByRole('group')).toBeNull()
  fireEvent.click(screen.getByText('Begin Act I', { selector: '.text-button' }))
  expect(screen.getByText('Scene 1 of 6')).toBeTruthy()
  expect(screen.queryByRole('checkbox', { checked: true })).toBeNull()
  expect(screen.queryByText('Operation Birthday Intelligence')).toBeNull()
})

it('keeps the same draft when the countdown becomes Act II, then clears it for Pip', () => {
  const root = openAt(19)
  fireEvent.click(screen.getByText('Begin Act I', { selector: '.text-button' }))
  fireEvent.click(screen.getAllByRole('checkbox')[0])
  fireEvent.click(screen.getByText('Next Scene'))
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.getByText('Act II: The Celebration')).toBeTruthy()
  expect(screen.queryByRole('timer')).toBeNull()
  expect(screen.getByText('Scene 2 of 6')).toBeTruthy()
  vi.setSystemTime(Date.UTC(2026, 11, 20, 23, 59, 59))
  act(() => vi.advanceTimersByTime(1000))
  expect(root.dataset.decoration).toBe('stars')
  expect(screen.queryByText('Next Scene')).toBeNull()
  expect(screen.getByText('Begin questionnaire')).toBeTruthy()
})

it('identifies the sister and her six answers in the Formspree payload', async () => {
  const post = vi.fn().mockResolvedValue(Response.json({ ok: true }))
  vi.stubGlobal('fetch', post)
  const answers = {
    activities: ['Visiting somewhere new'],
    atmosphere: 'Something quiet and cosy',
    spending: 'Tickets to an experience or event',
    gift: ['Technology or gadgets', 'Money or gift cards'],
    surprises: 'I love a good surprise',
    requests: '',
  }
  await sendAnswers(sister, '2026-12-20', answers, '', 'https://formspree.io/f/example')
  const payload = JSON.parse(post.mock.calls[0][1].body)
  expect(payload).toMatchObject({
    recipient: sister.name, profile_id: 'sister', birthday_occurrence: '2026-12-20',
  })
  expect(payload.message).toContain(`4. ${sister.quiz.questions[3].prompt}\nTechnology or gadgets, Money or gift cards`)
  expect(payload.message).toContain(`6. ${sister.quiz.questions[5].prompt}\nSkipped`)
})
