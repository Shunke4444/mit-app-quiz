import { Progress } from '@/components/ui/progress'

interface QuizProgressProps {
  current: number
  total: number
}

export function QuizProgress({ current, total }: QuizProgressProps) {
  const percentage = ((current + 1) / total) * 100

  return (
    <div className="space-y-2">
      <p className="text-sm text-muted-foreground">
        Question {current + 1} of {total}
      </p>
      <Progress value={percentage} />
    </div>
  )
}
