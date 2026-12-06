import type { Question } from '../types/birthday'

export const ellaQuestions: Question[] = [
  {
    id: 'motive', type: 'single', required: true, title: 'Establishing a motive',
    prompt: 'Hypothetically, someone is planning a suspiciously nice day for you. What sounds best?',
    options: ['Getting dressed up for a fancy evening', 'A spontaneous adventure somewhere new', 'A cosy day with my favourite person', 'A little bit of everything'],
    feedback: 'Interesting. The investigation is progressing.',
  },
  {
    id: 'scene', type: 'single', required: true, title: 'Setting the scene',
    prompt: 'Pick your ideal birthday atmosphere.',
    options: ['City lights and beautiful views', 'Somewhere elegant and luxurious', 'Somewhere fun and lively', 'Somewhere quiet and intimate'],
    feedback: 'Your extremely classified preferences have been noted.',
  },
  {
    id: 'spending', type: 'single', required: true, title: 'Financial irresponsibility',
    prompt: "You've been given £100 that you absolutely cannot spend on anything sensible. What are you buying?",
    options: ['Clothes or accessories', 'Beauty products or perfume', "Something I've wanted for ages", 'An experience or activity'],
    feedback: 'A fascinating contribution to our entirely legitimate research.',
  },
  {
    id: 'gift', type: 'single', required: true, title: 'The gift investigation',
    prompt: 'Which type of gift would make you happiest?',
    options: ['Something sentimental', "Something I've mentioned wanting", 'Something fashionable', 'A surprise experience'],
    feedback: 'No suspicious purchases are being planned. Probably.',
  },
  {
    id: 'surprises', type: 'single', required: true, title: 'Assessing the threat level',
    prompt: 'How much do you enjoy surprises?',
    options: ['Surprise me completely', 'Give me a little hint', 'Let me choose some details', 'I need the entire itinerary'],
    feedback: 'Your preferred level of chaos has been established.',
  },
  {
    id: 'confession', type: 'text', required: false, maxLength: 1000, title: 'The final confession',
    prompt: "Is there anything you've secretly been wanting lately? This is obviously unrelated to your birthday.",
    feedback: 'The investigation is nearly complete.',
  },
]
