import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const categories = ['Science', 'History', 'Geography', 'Math']

interface StartScreenProps {
  onStart: () => void
  totalQuestions: number
}

export function StartScreen({ onStart, totalQuestions }: StartScreenProps) {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Quiz Challenge</CardTitle>
        <CardDescription>
          Test your knowledge with {totalQuestions} questions across multiple categories
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <Badge key={cat} variant="secondary">
              {cat}
            </Badge>
          ))}
        </div>
        <Button size="lg" className="w-full" onClick={onStart}>
          Start Quiz
        </Button>
      </CardContent>
    </Card>
  )
}
