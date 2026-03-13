import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { QuizProgress } from './QuizProgress'
import { QuestionCard } from './QuestionCard'
import type { Question } from '@/types/quiz'

interface QuizScreenProps {
  currentQuestion: Question
  currentQuestionIndex: number
  totalQuestions: number
  selectedAnswer: number | null
  isAnswered: boolean
  isLastQuestion: boolean
  onSelectAnswer: (index: number) => void
  onNext: () => void
}

export function QuizScreen({
  currentQuestion,
  currentQuestionIndex,
  totalQuestions,
  selectedAnswer,
  isAnswered,
  isLastQuestion,
  onSelectAnswer,
  onNext,
}: QuizScreenProps) {
  return (
    <Card>
      <CardContent className="space-y-6">
        <QuizProgress current={currentQuestionIndex} total={totalQuestions} />
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer}
          isAnswered={isAnswered}
          onSelectAnswer={onSelectAnswer}
        />
      </CardContent>
      {isAnswered && (
        <CardFooter>
          <Button size="lg" className="w-full" onClick={onNext}>
            {isLastQuestion ? 'See Results' : 'Next Question'}
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
