import { useQuiz } from '@/hooks/useQuiz'
import { StartScreen } from '@/components/StartScreen'
import { QuizScreen } from '@/components/QuizScreen'
import { ResultsScreen } from '@/components/ResultsScreen'

function App() {
  const quiz = useQuiz()

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        {quiz.screen === 'start' && (
          <StartScreen onStart={quiz.startQuiz} totalQuestions={quiz.totalQuestions} />
        )}
        {quiz.screen === 'quiz' && (
          <QuizScreen
            currentQuestion={quiz.currentQuestion}
            currentQuestionIndex={quiz.currentQuestionIndex}
            totalQuestions={quiz.totalQuestions}
            selectedAnswer={quiz.selectedAnswer}
            isAnswered={quiz.isAnswered}
            isLastQuestion={quiz.isLastQuestion}
            onSelectAnswer={quiz.selectAnswer}
            onNext={quiz.nextQuestion}
          />
        )}
        {quiz.screen === 'results' && (
          <ResultsScreen
            score={quiz.score}
            totalQuestions={quiz.totalQuestions}
            onRestart={quiz.restartQuiz}
          />
        )}
      </div>
    </div>
  )
}

export default App
