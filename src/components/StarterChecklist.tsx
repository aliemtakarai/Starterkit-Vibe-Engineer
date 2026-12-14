import { useId, useState } from 'react'
import type { ChecklistItem } from '../data/starterContent'
import { cn } from '../lib/cn'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { Card } from './ui/Card'

export interface StarterChecklistProps {
  readonly items: readonly ChecklistItem[]
}

export function StarterChecklist({ items }: StarterChecklistProps) {
  const [completedIds, setCompletedIds] = useState<readonly string[]>([])
  const listId = useId()

  const totalCount = items.length
  const completedCount = completedIds.length
  const progressPercent =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100)
  const isAllDone = totalCount > 0 && completedCount === totalCount

  function toggleItem(id: string) {
    setCompletedIds((current) =>
      current.includes(id)
        ? current.filter((existing) => existing !== id)
        : [...current, id],
    )
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-foreground">
            First-run checklist
          </h3>
          <p className="text-xs text-muted">
            Interactive state check — tick off steps as you set up your app.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant={isAllDone ? 'success' : 'accent'}>
            {String(completedCount)}/{String(totalCount)} done
          </Badge>
          {completedCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCompletedIds([])}
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      <div
        role="progressbar"
        aria-label="Starter setup progress"
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-valuenow={completedCount}
        className="h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle"
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-300 motion-reduce:transition-none',
            isAllDone ? 'bg-success' : 'bg-accent',
          )}
          style={{ width: `${String(progressPercent)}%` }}
        />
      </div>

      <ul className="divide-y divide-border">
        {items.map((item) => {
          const inputId = `${listId}-${item.id}`
          const checked = completedIds.includes(item.id)

          return (
            <li key={item.id} className="py-3 first:pt-0 last:pb-0">
              <label
                htmlFor={inputId}
                className="group flex cursor-pointer items-start gap-3"
              >
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-border-strong accent-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                />
                <span className="min-w-0 flex-1 space-y-0.5">
                  <span
                    className={cn(
                      'block text-sm font-medium transition-colors',
                      checked
                        ? 'text-muted line-through'
                        : 'text-foreground group-hover:text-accent',
                    )}
                  >
                    {item.title}
                  </span>
                  <span className="block text-xs text-muted">{item.detail}</span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
