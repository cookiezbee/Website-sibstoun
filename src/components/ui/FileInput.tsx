import * as React from 'react'

import { formControlDisabledSurfaceClassName } from '../../lib/formControlDisabledSurface'
import { cn } from '../../lib/utils'
import { Button } from './Button'

export type FileInputProps = {
  label?: string
  accept?: string
  required?: boolean
  disabled?: boolean
  value?: File | null
  onChange: (file: File | null) => void
  helperText?: string
  error?: string
  buttonText?: string
  statusText?: string
}

export function FileInput({
  label,
  accept,
  required,
  disabled,
  value,
  onChange,
  helperText,
  error,
  buttonText,
  statusText,
}: FileInputProps) {
  const inputId = React.useId()
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (value) return
    const el = fileInputRef.current
    if (el) el.value = ''
  }, [value])

  return (
    <div className={cn('flex min-w-0 w-full flex-col', disabled && 'pointer-events-none')}>
      {label ? (
        <label
          htmlFor={inputId}
          className={cn(
            'text-caption uppercase font-semibold mb-s',
            error ? 'text-error' : 'text-text-muted',
          )}
        >
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          'w-full min-w-0 rounded-sm border border-border-main bg-transparent px-m py-s text-body text-text-main outline-none transition-[color,background-color,border-color,opacity]',
          'focus-within:border-border-focus',
          error && 'border-error focus-within:border-error',
          disabled && formControlDisabledSurfaceClassName,
        )}
      >
        <div className="flex min-h-10 flex-nowrap items-center justify-between gap-m">
          <Button
            variant="ghost"
            type="button"
            disabled={disabled}
            onClick={() => {
              fileInputRef.current?.click()
            }}
            className="!shrink-0 uppercase text-primary hover:bg-disabled/50 !px-l !py-s"
          >
            {buttonText ?? 'Выбрать файл'}
          </Button>

          <div className="min-w-0 flex-1 overflow-hidden text-right">
            <span className="block truncate whitespace-nowrap text-caption text-text-muted">
              {statusText ?? value?.name ?? 'Файл не выбран'}
            </span>
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={accept}
        required={required}
        disabled={disabled}
        className="hidden"
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />

      {error ? (
        <span className="mt-xs text-caption text-error">{error}</span>
      ) : helperText ? (
        <span className="mt-xs text-caption text-text-muted">{helperText}</span>
      ) : null}
    </div>
  )
}

