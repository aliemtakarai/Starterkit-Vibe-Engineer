import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant = 'neutral' | 'accent' | 'success'

export interface BadgeProps extends ComponentProps<'span'> {
  /** Semantic tone for the badge. Defaults to 'neutral'. */
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'border-border bg-surface-subtle text-muted',
  accent: 'border-accent/25 bg-accent-subtle text-accent',
  success: 'border-success/25 bg-success-subtle text-success',
}

export function Badge({
  variant = 'neutral',
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight',
        variantClasses[variant],
        className,
      )}
      {...rest}
    />
  )
}
