import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { BirthdayQuiz } from '../src/components/BirthdayQuiz'
import { birthdays } from '../src/config/birthdays'
import { sendAnswers } from '../src/services/submissions'

afterEach(cleanup)
const [ella, pip] = birthdays
const profile = { ...pip, quiz: { ...pip.quiz, questions: [...pip.quiz.questions, ella.quiz.questions[5]] } }
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const view = (send: () => Promise<'accepted'>) => <BirthdayQuiz profile={profile} open onStart={() => {}} send={send}/>

it('validates, retains selections, skips optional text and only sends after review', async () => {
  const send = vi.fn().mockRejectedValueOnce(new Error('Try again')).mockResolvedValue('accepted')
  render(view(send))
  click('Next')
  expect(screen.getByRole('alert').textContent).toContain('Please answer')
  for (const option of ['Picnic', 'Dancing']) fireEvent.click(screen.getByLabelText(option))
  click('Next')
  click('Back')
  expect((screen.getByLabelText('Picnic') as HTMLInputElement).checked).toBe(true)
  click('Next')
  click('Review answers')
  expect(screen.getByText('Picnic, Dancing')).toBeTruthy()
  expect(screen.getByText('Skipped')).toBeTruthy()
  click('Edit Party plans')
  fireEvent.click(screen.getByLabelText('Picnic'))
  click('Next')
  click('Review answers')
  expect(send).not.toHaveBeenCalled()
  click('Send answers')
  await screen.findByRole('alert')
  expect(screen.getByRole('alert').textContent).toBe('Try again')
  click('Send answers')
  expect(await screen.findByText(profile.quiz.completionHeading)).toBeTruthy()
  expect(send).toHaveBeenLastCalledWith({ activities: ['Dancing'] }, '')
})
it('locks a pending submission and resets on profile change', async () => {
  let release!: (r: 'accepted') => void
  const send = vi.fn(() => new Promise<'accepted'>(resolve => { release = resolve }))
  const { rerender } = render(view(send))
  fireEvent.click(screen.getByLabelText('Picnic'))
  click('Next')
  click('Review answers')
  click('Send answers')
  click('Sending…')
  expect(send).toHaveBeenCalledTimes(1)
  release('accepted')
  await waitFor(() => expect(screen.getByText(profile.quiz.completionHeading)).toBeTruthy())
  rerender(<BirthdayQuiz profile={{ ...profile, id: 'other' }} open onStart={() => {}} send={send}/>)
  expect((screen.getByLabelText('Picnic') as HTMLInputElement).checked).toBe(false)
})

const endpoint = 'https://formspree.io/f/example'
it('sends one readable JSON payload and checks the provider acknowledgement', async () => {
  const post = vi.fn().mockResolvedValueOnce(Response.json({ ok: true })).mockResolvedValueOnce(Response.json({ error: 'invalid' }, { status: 422 }))
    .mockResolvedValueOnce(Response.json({ ok: false })).mockRejectedValueOnce(new Error('offline'))
  vi.stubGlobal('fetch', post)
  const send = () => sendAnswers(profile, '2026-06-08', { activities: ['Dancing'] }, '', endpoint)
  expect(await send()).toBe('accepted')
  const [url, init] = post.mock.calls[0]
  expect(url).toBe(endpoint)
  expect(JSON.parse(init.body)).toMatchObject({ recipient: 'Pip', profile_id: pip.id, birthday_occurrence: '2026-06-08',
    submitted_at: expect.stringMatching(/^\d{4}-/), message: expect.stringContaining('1. Which activities sound good?\nDancing\n\n2.'), _gotcha: '' })
  for (let i = 0; i < 3; i++) await expect(send()).rejects.toThrow(/try again/)
})
it('reports a missing endpoint and rejects invalid answers before fetching', async () => {
  const post = vi.fn()
  vi.stubGlobal('fetch', post)
  await expect(sendAnswers(pip, '2026-06-08', { activities: ['Picnic'] }, '', '')).rejects.toThrow(/configure/)
  await expect(sendAnswers(pip, '2026-06-08', { activities: ['unlisted'] }, '', endpoint)).rejects.toThrow(/available options/)
  expect(post).not.toHaveBeenCalled()
})
