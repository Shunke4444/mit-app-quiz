import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Question } from '@/types/quiz'

interface QuestionCardProps {
  question: Question
  selectedAnswer: number | null
  isAnswered: boolean
  onSelectAnswer: (index: number) => void
}

export function QuestionCard({
  question,
  selectedAnswer,
  isAnswered,
  onSelectAnswer,
}: QuestionCardProps) {
  function getButtonVariant(index: number) {
    if (!isAnswered) return 'outline' as const
    if (index === question.correctIndex) return 'default' as const
    if (index === selectedAnswer) return 'destructive' as const
    return 'outline' as const
  }

  function getButtonClass(index: number) {
    if (!isAnswered) return ''
    if (index === question.correctIndex)
      return 'bg-green-600 text-white hover:bg-green-600 border-green-600'
    if (index === selectedAnswer && index !== question.correctIndex)
      return ''
    return 'opacity-50'
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Badge variant="outline">{question.category}</Badge>
        <h2 className="text-lg font-semibold">{question.question}</h2>
      </div>
      <div className="space-y-2">
        {question.options.map((option, index) => (
          <Button
            key={index}
            variant={getButtonVariant(index)}
            size="lg"
            className={`w-full justify-start text-left ${getButtonClass(index)}`}
            onClick={() => onSelectAnswer(index)}
            disabled={isAnswered}
          >
            {option}
          </Button>
        ))}
      </div>
      {isAnswered && (
        <p
          className={`text-sm font-medium ${
            selectedAnswer === question.correctIndex
              ? 'text-green-600'
              : 'text-destructive'
          }`}
        >
          {selectedAnswer === question.correctIndex
            ? 'Correct!'
            : `Incorrect! The answer is ${question.options[question.correctIndex]}.`}
        </p>
      )}
    </div>
  )
}
