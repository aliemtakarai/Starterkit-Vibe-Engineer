import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn'

export interface CardProps extends ComponentProps<'div'> {
  /** Adds hover elevation and border highlight for interactive cards. */
  interactive?: boolean
}

export function Card({
  interactive = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        '@container rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs',
        interactive &&
          'transition-colors motion-reduce:transition-none hover:border-border-strong hover:bg-surface-subtle/60',
        className,
      )}
      {...rest}
    />
  )
}
