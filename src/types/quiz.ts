export interface Question {
  id: number
  question: string
  options: string[]
  correctIndex: number
  category: string
}

export interface UserAnswer {
  questionId: number
  selectedIndex: number
  isCorrect: boolean
}

export type Screen = 'start' | 'quiz' | 'results'

export interface QuizState {
  screen: Screen
  currentQuestionIndex: number
  score: number
  selectedAnswer: number | null
  isAnswered: boolean
  answers: UserAnswer[]
}
