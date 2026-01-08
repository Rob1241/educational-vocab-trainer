import { Injectable } from '@angular/core';
import { Chapter, Question } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ContentService {
  getChapters(): Chapter[] {
    return CHAPTERS;
  }

  getChapter(id: number): Chapter | undefined {
    return CHAPTERS.find(c => c.id === id);
  }

  getQuestionsByChapter(chapterId: number): Question[] {
    return QUESTIONS[chapterId] ?? [];
  }
}

/**
 * NOTE:
 * We keep the field names { el, en } to avoid changing other components.
 * Here "el" now stores the FOREIGN language word (French), and "en" stores English.
 */

const CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'Basics',
    goal: 'Learn everyday beginner French words and how to remember them.',
    vocab: [
      { el: 'bonjour', en: 'hello', note: 'common greeting' },
      { el: 'salut', en: 'hi', note: 'informal' },
      { el: 'merci', en: 'thank you' },
      { el: 's’il vous plaît', en: 'please', note: 'polite' },
      { el: 'oui', en: 'yes' },
      { el: 'non', en: 'no' },
      { el: 'bonsoir', en: 'good evening' },
      { el: 'bonne nuit', en: 'good night' }
    ],
    theory: {
      visual: [
        'Look at the French word and link it to a simple mental image.',
        'Make mini flashcards: FR on one side, EN on the other.',
        'Repetition rule: review after 10 minutes, 1 day, 3 days.'
      ],
      auditory: [
        'Press “Speak” to hear the word. Repeat it out loud.',
        'Focus on rhythm and nasal sounds (on / an / in).',
        'Say FR → EN → FR to strengthen recall.'
      ],
      kinesthetic: [
        'Use flashcards: reveal, then mark “I know / I don’t know”.',
        'Type the English meaning to force active recall.',
        'Short sessions: 3–5 minutes, multiple times.'
      ]
    }
  },
  {
    id: 2,
    title: 'Food',
    goal: 'Learn common French food words for cafés and restaurants.',
    vocab: [
      { el: 'eau', en: 'water' },
      { el: 'café', en: 'coffee' },
      { el: 'thé', en: 'tea' },
      { el: 'pain', en: 'bread' },
      { el: 'fromage', en: 'cheese' },
      { el: 'salade', en: 'salad' },
      { el: 'menu', en: 'menu' },
      { el: 'addition', en: 'bill / check' }
    ],
    theory: {
      visual: [
        'Group by category: drinks vs food vs “restaurant words”.',
        'Write FR next to a small icon (☕, 🥖, 🧀).',
        'Keep a mini “menu” list to visualize context.'
      ],
      auditory: [
        'Say the word as you imagine ordering it.',
        'Practice: “Je voudrais ___, s’il vous plaît.” (I would like ___, please.)',
        'Listen → repeat → listen again.'
      ],
      kinesthetic: [
        'Do fast flashcard rounds: 10 cards in 60 seconds.',
        'Type the translation instead of only recognizing it.',
        'Repeat wrong cards immediately.'
      ]
    }
  },
  {
    id: 3,
    title: 'Travel',
    goal: 'Learn travel words: directions, tickets, and essentials in French.',
    vocab: [
      { el: 'billet', en: 'ticket' },
      { el: 'gare', en: 'station' },
      { el: 'aéroport', en: 'airport' },
      { el: 'hôtel', en: 'hotel' },
      { el: 'carte', en: 'map' },
      { el: 'à droite', en: 'right' },
      { el: 'à gauche', en: 'left' },
      { el: 'tout droit', en: 'straight ahead' }
    ],
    theory: {
      visual: [
        'Place words on a simple map: station, airport, hotel.',
        'Use arrows for à droite / à gauche (right/left).',
        'Make a 2-column list FR → EN and highlight trouble words.'
      ],
      auditory: [
        'Repeat direction words with gestures (turn right/left).',
        'Practice: “Où est ___ ?” (Where is ___?) out loud.',
        'Use “Speak” to drill pronunciation.'
      ],
      kinesthetic: [
        'Flashcards + timed recall: answer before revealing.',
        'Type translations for direction words quickly.',
        'Re-test after a short break to strengthen memory.'
      ]
    }
  }
];

const QUESTIONS: Record<number, Question[]> = {
  1: [
    {
      id: '1-mcq-1',
      type: 'mcq',
      prompt: 'What does "merci" mean?',
      options: ['Please', 'Thank you', 'Good night', 'Hello'],
      correctIndex: 1,
      explanation: '"merci" means "Thank you".',
      points: 2
    },
    {
      id: '1-tf-1',
      type: 'truefalse',
      prompt: '"oui" means "no".',
      correct: false,
      explanation: '"oui" means "yes".',
      points: 1
    },
    {
      id: '1-fill-1',
      type: 'fill',
      prompt: 'Type the English meaning: "non" = ____',
      correctAnswer: 'no',
      explanation: '"non" means "no".',
      points: 2
    },
    {
      id: '1-mcq-2',
      type: 'mcq',
      prompt: 'Which phrase is "Good evening"?',
      options: ['bonsoir', 'bonne nuit', 's’il vous plaît', 'salut'],
      correctIndex: 0,
      explanation: '"bonsoir" is "Good evening".',
      points: 2
    },
    {
      id: '1-tf-2',
      type: 'truefalse',
      prompt: '"s’il vous plaît" can mean "please".',
      correct: true,
      explanation: '"s’il vous plaît" is the polite way to say "please".',
      points: 1
    },
    {
      id: '1-fill-2',
      type: 'fill',
      prompt: 'Type the English meaning: "bonne nuit" = ____',
      correctAnswer: 'good night',
      explanation: '"bonne nuit" means "Good night".',
      points: 2
    }
  ],
  2: [
    {
      id: '2-mcq-1',
      type: 'mcq',
      prompt: 'What does "eau" mean?',
      options: ['Water', 'Bread', 'Coffee', 'Bill'],
      correctIndex: 0,
      explanation: '"eau" means "Water".',
      points: 2
    },
    {
      id: '2-fill-1',
      type: 'fill',
      prompt: 'Type the English meaning: "café" = ____',
      correctAnswer: 'coffee',
      explanation: '"café" means "Coffee".',
      points: 2
    },
    {
      id: '2-tf-1',
      type: 'truefalse',
      prompt: '"pain" means "cheese".',
      correct: false,
      explanation: '"pain" means "bread".',
      points: 1
    },
    {
      id: '2-mcq-2',
      type: 'mcq',
      prompt: 'Which word means "bill / check"?',
      options: ['salade', 'addition', 'thé', 'fromage'],
      correctIndex: 1,
      explanation: '"addition" is the bill/check in a restaurant.',
      points: 2
    },
    {
      id: '2-tf-2',
      type: 'truefalse',
      prompt: '"thé" means "tea".',
      correct: true,
      explanation: '"thé" means "tea".',
      points: 1
    },
    {
      id: '2-fill-2',
      type: 'fill',
      prompt: 'Type the English meaning: "fromage" = ____',
      correctAnswer: 'cheese',
      explanation: '"fromage" means "cheese".',
      points: 2
    }
  ],
  3: [
    {
      id: '3-mcq-1',
      type: 'mcq',
      prompt: 'What does "billet" mean?',
      options: ['Ticket', 'Map', 'Hotel', 'Airport'],
      correctIndex: 0,
      explanation: '"billet" means "ticket".',
      points: 2
    },
    {
      id: '3-fill-1',
      type: 'fill',
      prompt: 'Type the English meaning: "carte" = ____',
      correctAnswer: 'map',
      explanation: '"carte" means "map".',
      points: 2
    },
    {
      id: '3-tf-1',
      type: 'truefalse',
      prompt: '"à droite" means "right".',
      correct: true,
      explanation: '"à droite" is "right".',
      points: 1
    },
    {
      id: '3-mcq-2',
      type: 'mcq',
      prompt: 'Which word means "airport"?',
      options: ['gare', 'aéroport', 'hôtel', 'à gauche'],
      correctIndex: 1,
      explanation: '"aéroport" means "airport".',
      points: 2
    },
    {
      id: '3-tf-2',
      type: 'truefalse',
      prompt: '"à gauche" means "right".',
      correct: false,
      explanation: '"à gauche" means "left".',
      points: 1
    },
    {
      id: '3-fill-2',
      type: 'fill',
      prompt: 'Type the English meaning: "hôtel" = ____',
      correctAnswer: 'hotel',
      explanation: '"hôtel" means "hotel".',
      points: 2
    }
  ]
};
