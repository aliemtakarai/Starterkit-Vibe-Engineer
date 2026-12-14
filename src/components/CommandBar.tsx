import { useEffect, useRef, useState } from 'react'
import type { CommandItem } from '../data/starterContent'
import { cn } from '../lib/cn'
import { CheckIcon, CopyIcon, TerminalIcon } from './Icons'
import { Button } from './ui/Button'
import { Card } from './ui/Card'

export interface CommandBarProps {
  readonly commands: readonly CommandItem[]
}

export function CommandBar({ commands }: CommandBarProps) {
  const [selectedId, setSelectedId] = useState<string>(
    () => commands.at(0)?.id ?? '',
  )
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timerRef = useRef<number | null>(null)

  const activeCommand =
    commands.find((item) => item.id === selectedId) ?? commands.at(0)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  function scheduleStatusReset() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      timerRef.current = null
    }, 1800)
  }

  function handleSelect(id: string) {
    setSelectedId(id)
    setCopyStatus('idle')
  }

  async function handleCopy() {
    if (!activeCommand) {
      return
    }
    try {
      await navigator.clipboard.writeText(activeCommand.command)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
    scheduleStatusReset()
  }

  if (!activeCommand) {
    return null
  }

  return (
    <Card className="p-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-subtle/70 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-muted">
          <TerminalIcon className="text-accent" />
          <span>Quick Commands</span>
        </div>
        <div
          role="tablist"
          aria-label="Project npm commands"
          className="flex flex-wrap items-center gap-1"
        >
          {commands.map((item) => {
            const isSelected = item.id === activeCommand.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(item.id)}
                className={cn(
                  'cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors motion-reduce:transition-none focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                  isSelected
                    ? 'bg-surface-elevated text-foreground shadow-xs ring-1 ring-border'
                    : 'text-muted hover:bg-surface-elevated/60 hover:text-foreground',
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-4 @sm:flex-row @sm:items-center @sm:justify-between">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 font-mono text-sm text-foreground">
            <span className="select-none text-accent" aria-hidden="true">
              $
            </span>
            <code className="truncate font-semibold">{activeCommand.command}</code>
          </div>
          <p className="text-xs text-muted">{activeCommand.description}</p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={handleCopy}
          aria-live="polite"
          className="shrink-0 self-start @sm:self-center"
        >
          {copyStatus === 'copied' ? (
            <>
              <CheckIcon className="text-success" />
              <span>Copied</span>
            </>
          ) : copyStatus === 'error' ? (
            <span>Copy unavailable</span>
          ) : (
            <>
              <CopyIcon />
              <span>Copy</span>
            </>
          )}
        </Button>
      </div>
    </Card>
  )
}
