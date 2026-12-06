import type { BirthdayProfile } from '../types/birthday'
import { readable, validate, type Answers } from '../utils/answers'

export const mockMode = import.meta.env.DEV && import.meta.env.VITE_MOCK_SUBMISSIONS === 'true'

export async function sendAnswers(profile: BirthdayProfile, occurrence: string, answers: Answers, trap: string,
  endpoint: string | undefined = import.meta.env.VITE_FORMSPREE_ENDPOINT): Promise<'accepted' | 'mock'> {
  const lines = profile.quiz.questions.map((q, i) => {
    const issue = validate(q, answers[q.id])
    if (issue) throw new Error(issue)
    return (i + 1) + '. ' + q.prompt + '\n' + readable(answers[q.id])
  })
  if (mockMode) return 'mock'
  if (!endpoint || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(endpoint)) {
    throw new Error('The planner needs to configure the Formspree endpoint before answers can be sent.')
  }
  const payload = {
    subject: 'Birthday investigation · ' + profile.name,
    recipient: profile.name, profile_id: profile.id, birthday_occurrence: occurrence,
    submitted_at: new Date().toISOString(), message: lines.join('\n\n'), _gotcha: trap,
  }
  try {
    const response = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload), signal: AbortSignal.timeout(20000) })
    if (response.ok && (await response.json()).ok === true) return 'accepted'
  } catch { /* Keep the draft available for retry after network and response errors. */ }
  throw new Error('We couldn’t confirm your submission. Your answers are still here. Please try again.')
}
