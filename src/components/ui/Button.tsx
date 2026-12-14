import type { ComponentProps } from 'react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentProps<'button'> {
  /** Visual emphasis variant. Defaults to 'primary'. */
  variant?: ButtonVariant
  /** Control height and horizontal padding. Defaults to 'md'. */
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-accent-foreground shadow-xs hover:bg-accent-hover active:translate-y-px',
  secondary:
    'border border-border bg-surface-elevated text-foreground shadow-xs hover:border-border-strong hover:bg-surface-subtle active:translate-y-px',
  ghost:
    'bg-transparent text-muted hover:bg-surface-subtle hover:text-foreground',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-lg px-3 text-xs gap-1.5',
  md: 'h-10 rounded-xl px-4 text-sm gap-2',
  lg: 'h-11 rounded-xl px-5 text-sm gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center font-medium transition-colors motion-reduce:transition-none focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...rest}
    />
  )
}
