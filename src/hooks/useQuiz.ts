import { useState } from 'react'
import { questions } from '@/data/questions'
import type { QuizState } from '@/types/quiz'

const initialState: QuizState = {
  screen: 'start',
  currentQuestionIndex: 0,
  score: 0,
  selectedAnswer: null,
  isAnswered: false,
  answers: [],
}

export function useQuiz() {
  const [state, setState] = useState<QuizState>(initialState)

  const currentQuestion = questions[state.currentQuestionIndex]
  const totalQuestions = questions.length
  const isLastQuestion = state.currentQuestionIndex === totalQuestions - 1

  function startQuiz() {
    setState({ ...initialState, screen: 'quiz' })
  }

  function selectAnswer(index: number) {
    if (state.isAnswered) return

    const isCorrect = index === currentQuestion.correctIndex

    setState((prev) => ({
      ...prev,
      selectedAnswer: index,
      isAnswered: true,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: [
        ...prev.answers,
        {
          questionId: currentQuestion.id,
          selectedIndex: index,
          isCorrect,
        },
      ],
    }))
  }

  function nextQuestion() {
    if (isLastQuestion) {
      setState((prev) => ({ ...prev, screen: 'results' }))
    } else {
      setState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        isAnswered: false,
      }))
    }
  }

  function restartQuiz() {
    setState(initialState)
  }

  return {
    ...state,
    currentQuestion,
    totalQuestions,
    isLastQuestion,
    startQuiz,
    selectAnswer,
    nextQuestion,
    restartQuiz,
  }
}
