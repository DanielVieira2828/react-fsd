import { Button } from '@/shared/ui/button'
import { useCounter } from '../model/useCounter'

export function CounterButton() {
  const { count, increment } = useCounter()

  return (
    <Button onClick={increment}>
      Contador: {count}
    </Button>
  )
}
