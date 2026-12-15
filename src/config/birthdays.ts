import type { BirthdayProfile, Theme } from '../types/birthday'
import { ellaQuestions } from './ellaQuestions'
import { sister } from './sister'

export const rose: Theme = {
  primary: '#802d46', secondary: '#efd0cf', accent: '#be6678', background: '#faf5ed',
  surface: '#fffaf3', text: '#452936', muted: '#73565e', headingFont: "Georgia, 'Times New Roman', serif",
  bodyFont: "system-ui, sans-serif", decoration: 'hearts',
}
const ella: BirthdayProfile = {
  id: 'ella', name: 'Ella', month: 12, day: 15, enabled: true, theme: rose,
  heading: "It's almost Ella's day!", subtitle: "Unfortunately, getting older is mandatory. Having fun isn't.",
  countdownLabel: 'Time until the celebration',
  birthdayMessage: 'Wishing you a day full of little surprises and plenty of reasons to smile.',
  quiz: { enabled: true, title: 'Operation Birthday Intelligence',
    intro: 'A few discreet enquiries for the birthday planner. Your cooperation is highly appreciated.',
    questions: ellaQuestions, completionHeading: 'Investigation complete.',
    completionMessage: 'Thank you for cooperating. Your answers will definitely not be used by a certain someone to make your birthday extra special.' },
}

const demo: BirthdayProfile = {
  ...ella, id: 'pip-demo', name: 'Pip', month: 6, day: 8,
  heading: "It's almost Pip's day!", subtitle: 'The stars have pencilled in a party.',
  theme: { ...rose, primary: '#35534e', secondary: '#d6e4d9', accent: '#638375', background: '#f3f6ed',
    text: '#203e38', muted: '#506960', decoration: 'stars' },
  birthdayMessage: 'Here’s to a sparkling day, Pip!',
  quiz: { ...ella.quiz, intro: 'Help plan a birthday for Pip, our fictional guest.',
    questions: [{ id: 'activities', title: 'Party plans', prompt: 'Which activities sound good?',
      type: 'multiple', required: true, options: ['Picnic', 'Stargazing', 'Dancing'], feedback: 'Plans are taking shape.' }],
    completionMessage: 'Thank you for helping plan the celebration.' },
}

export const birthdays = [ella, demo, sister]
