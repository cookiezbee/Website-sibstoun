import * as React from 'react'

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
}: FileInputProps) {
  const inputId = React.useId()

  return (
    <div className="flex flex-col">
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
          'w-full py-[10px] px-m bg-transparent border rounded-sm outline-none transition-colors text-body text-text-main',
          'border-border-main',
          'focus-within:border-border-focus',
          error && 'border-error focus-within:border-error',
          disabled && 'opacity-70',
        )}
      >
        <div className="flex items-center justify-between gap-m">
          <Button
            variant="secondary"
            type="button"
            disabled={disabled}
            onClick={() => {
              const el = document.getElementById(inputId) as HTMLInputElement | null
              el?.click()
            }}
            className="!py-s !px-l"
          >
            Выбери файл
          </Button>

          <div className="min-w-0 flex-1 text-right">
            <span className="text-caption text-text-muted truncate block">
              {value?.name ?? 'Файл не выбран'}
            </span>
          </div>
        </div>
      </div>

      <input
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

