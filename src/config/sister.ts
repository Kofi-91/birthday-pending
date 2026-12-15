import type { BirthdayProfile } from '../types/birthday'

export const sister: BirthdayProfile = {
  id: 'sister',
  name: 'Marilyn',
  month: 12,
  day: 20,
  enabled: true,

  heading: 'The stage is yours.',
  subtitle: 'Every star deserves a moment in the spotlight. Consider this your opportunity to drop a few birthday hints.',
  countdownLabel: 'Until Opening Night',

  birthdayMessage: 'Happy birthday, Marilyn! I hope this next chapter brings you happiness, new opportunities, wonderful experiences and plenty of reasons to smile. May you continue to grow, discover new things and achieve whatever you set your mind to. Enjoy your special day!',

  theme: {
    background: '#17130E',
    primary: '#C89B3C',
    surface: '#F2E3C2',
    secondary: '#795326',
    text: '#FFF5DC',
    muted: '#F2E3C2',
    accent: '#F2D082',
    headingFont: "Georgia, 'Times New Roman', serif",
    bodyFont: 'system-ui, sans-serif',
    decoration: 'theatre',
  },

  labels: {
    start: 'Begin Act I',
    tab: 'Playbill',
    stamp: 'Act I',
    step: 'Scene',
    next: 'Next Scene',
    review: 'Review the Script',
    submit: 'Final Curtain',
    celebration: 'Act II: The Celebration',
  },

  quiz: {
    enabled: true,
    title: 'Behind the curtain',
    intro: 'Six scenes dedicated to you, your interests and a few things that might make your birthday a little more special. Think of it as your official opportunity to drop hints.',

    completionHeading: 'Take a bow!',
    completionMessage: 'Your notes have officially made it backstage. Thanks for giving me a little insight into your world. No spoilers or promises, but at least I know where to start.',

    questions: [
      {
        id: 'activities',
        type: 'multiple',
        required: true,
        title: 'Beyond the stage',
        prompt: 'What kinds of experiences would you genuinely enjoy, whether for your birthday or sometime in the future?',
        options: [
          'A theatre show, concert or musical',
          'Visiting somewhere new',
          'Shopping and discovering new places',
          'Trying a new restaurant or café',
          'A cinema trip or movie night',
          'A creative workshop or new hobby',
          'Something relaxing and peaceful',
        ],
        feedback: 'A little inspiration for future occasions.',
      },

      {
        id: 'atmosphere',
        type: 'single',
        required: true,
        title: 'Your starring role',
        prompt: 'What does your ideal birthday look like?',
        options: [
          'Something quiet and cosy',
          'Getting dressed up and going somewhere nice',
          'Celebrating with my favourite people',
          'Doing something new and exciting',
          'A relaxed day doing whatever I want',
        ],
        feedback: 'Every star has their own idea of a perfect performance.',
      },

      {
        id: 'spending',
        type: 'single',
        required: true,
        title: 'Something worth celebrating',
        prompt: 'If you could choose one birthday treat, what would you appreciate most?',
        options: [
          'A gift I have wanted for a while',
          'Money towards something I am saving for',
          'Tickets to an experience or event',
          'Something small but thoughtful',
          'A gift card so I can choose for myself',
        ],
        feedback: 'The art of gift-giving just became slightly less complicated.',
      },

      {
        id: 'gift',
        type: 'multiple',
        required: true,
        title: 'The props department',
        prompt: 'Which of these would you actually be excited to receive?',
        options: [
          'Clothes, shoes or fashion accessories',
          'Jewellery or accessories',
          'Perfume, beauty or skincare products',
          'Technology or gadgets',
          'Books, art or creative supplies',
          'Something related to my hobbies',
          'Tickets or experience vouchers',
          'Money or gift cards',
          'Something completely different',
        ],
        feedback: 'The props department appreciates the guidance.',
      },

      {
        id: 'surprises',
        type: 'single',
        required: true,
        title: 'The element of surprise',
        prompt: 'When it comes to receiving gifts, which sounds most like you?',
        options: [
          'I love a good surprise',
          'I prefer something from my wish list',
          'Give me a few options and let me choose',
          'I would rather tell you exactly what I want',
          'I am happy with anything thoughtful',
        ],
        feedback: 'An important distinction between a plot twist and a shopping disaster.',
      },

      {
        id: 'requests',
        type: 'text',
        required: false,
        maxLength: 1000,
        title: 'Director’s notes',
        prompt: 'Anything else I should know? Things you have had your eye on, hobbies you are enjoying, places you would love to visit or something you have always wanted to try. Feel free to include specific products, links or wish lists.',
        feedback: 'Sometimes the best ideas are hidden in the small print.',
      },
    ],
  },
}