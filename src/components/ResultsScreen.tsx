import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

interface ResultsScreenProps {
  score: number
  totalQuestions: number
  onRestart: () => void
}

function getMessage(percentage: number) {
  if (percentage >= 80) return 'Great job!'
  if (percentage >= 50) return 'Good effort!'
  return 'Keep practicing!'
}

export function ResultsScreen({ score, totalQuestions, onRestart }: ResultsScreenProps) {
  const percentage = Math.round((score / totalQuestions) * 100)

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Quiz Complete!</CardTitle>
        <CardDescription>{getMessage(percentage)}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center space-y-2">
          <p className="text-4xl font-bold">
            {score}/{totalQuestions}
          </p>
          <Badge variant="secondary">{percentage}%</Badge>
        </div>
        <Progress value={percentage} />
        <Button size="lg" className="w-full" onClick={onRestart}>
          Restart Quiz
        </Button>
      </CardContent>
    </Card>
  )
}
