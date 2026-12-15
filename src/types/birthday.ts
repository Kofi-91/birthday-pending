export interface Schedule {
  id: string
  month: number
  day: number
  enabled: boolean
  priority?: number
}

export interface Theme {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
  muted: string
  headingFont: string
  bodyFont: string
  decoration: 'hearts' | 'stars' | 'confetti' | 'theatre'
}

interface QuestionBase {
  id: string
  title: string
  prompt: string
  required: boolean
  feedback: string
}
export type Question = QuestionBase & (
  | { type: 'single' | 'multiple'; options: string[] }
  | { type: 'text'; maxLength: number }
)
export interface BirthdayProfile extends Schedule {
  name: string
  heading: string
  subtitle: string
  countdownLabel: string
  birthdayMessage: string
  theme: Theme
  labels?: {
    start?: string
    tab?: string
    stamp?: string
    step?: string
    next?: string
    review?: string
    submit?: string
    celebration?: string
  }
  quiz: {
    enabled: boolean
    title: string
    intro: string
    questions: Question[]
    completionHeading: string
    completionMessage: string
  }
}
