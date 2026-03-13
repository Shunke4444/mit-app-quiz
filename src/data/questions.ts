import type { Question } from '@/types/quiz'

export const questions: Question[] = [
  {
    id: 1,
    question: 'What planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctIndex: 1,
    category: 'Science',
  },
  {
    id: 2,
    question: 'What is the chemical symbol for water?',
    options: ['CO2', 'NaCl', 'H2O', 'O2'],
    correctIndex: 2,
    category: 'Science',
  },
  {
    id: 3,
    question: 'Who painted the Mona Lisa?',
    options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'],
    correctIndex: 2,
    category: 'History',
  },
  {
    id: 4,
    question: 'In what year did World War II end?',
    options: ['1943', '1944', '1945', '1946'],
    correctIndex: 2,
    category: 'History',
  },
  {
    id: 5,
    question: 'What is the largest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correctIndex: 3,
    category: 'Geography',
  },
  {
    id: 6,
    question: 'What is the capital of Australia?',
    options: ['Sydney', 'Melbourne', 'Canberra', 'Brisbane'],
    correctIndex: 2,
    category: 'Geography',
  },
  {
    id: 7,
    question: 'What is the square root of 144?',
    options: ['10', '11', '12', '14'],
    correctIndex: 2,
    category: 'Math',
  },
  {
    id: 8,
    question: 'What is 15% of 200?',
    options: ['20', '25', '30', '35'],
    correctIndex: 2,
    category: 'Math',
  },
  {
    id: 9,
    question: 'Which gas do plants absorb from the atmosphere?',
    options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
    correctIndex: 2,
    category: 'Science',
  },
  {
    id: 10,
    question: 'What is the longest river in the world?',
    options: ['Amazon', 'Nile', 'Mississippi', 'Yangtze'],
    correctIndex: 1,
    category: 'Geography',
  },
]
