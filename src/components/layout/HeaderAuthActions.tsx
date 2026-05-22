import { Calculator, LogOut } from 'lucide-react'
import { useNavigate } from '@tanstack/react-router'

import { useReturnToForLogin } from '../../hooks/useReturnToForLogin'
import { useRerenderOnAuthChange } from '../../hooks/useRerenderOnAuthChange'
import { Button } from '../ui/Button'
import { clearAccessToken, getValidAccessToken } from '../../lib/auth'
import { cn } from '../../lib/utils'

type HeaderAuthActionsProps = {
  layout?: 'inline' | 'full'
  onMobilePanelClose?: () => void
}

const segmentClass =
  'flex min-h-[2.75rem] min-w-0 items-center justify-center py-m font-medium text-body uppercase transition-all duration-200 text-bg-section hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-inset active:scale-[0.98]'

export function HeaderAuthActions({ layout = 'inline', onMobilePanelClose }: HeaderAuthActionsProps) {
  useRerenderOnAuthChange()
  const returnTo = useReturnToForLogin()
  const navigate = useNavigate()

  const token = getValidAccessToken()

  if (!token) {
    return (
      <Button
        variant="primary"
        type="button"
        className={layout === 'full' ? 'w-full max-w-[17.5rem]' : undefined}
        onClick={() => {
          onMobilePanelClose?.()
          void navigate({
            to: '/login',
            search: { redirect: returnTo },
          } as unknown as Parameters<typeof navigate>[0])
        }}
      >
        Войти в систему
      </Button>
    )
  }

  return (
    <div
      role="group"
      aria-label="Аккаунт"
      className={cn(
        'inline-grid grid-cols-[1fr_auto_1fr] items-stretch overflow-hidden rounded-sm bg-primary text-bg-section shadow-none',
        layout === 'full' ? 'w-full max-w-[17.5rem]' : 'min-w-[7.5rem]',
      )}
    >
      <button
        type="button"
        className={segmentClass}
        onClick={() => {}}
        aria-label="Калькулятор"
      >
        <Calculator className="h-5 w-5 shrink-0" aria-hidden />
      </button>
      <div
        className="w-px shrink-0 self-stretch bg-white opacity-90 my-m"
        aria-hidden
      />
      <button
        type="button"
        className={segmentClass}
        onClick={() => {
          clearAccessToken()
          onMobilePanelClose?.()
        }}
        aria-label="Выход"
      >
        <LogOut className="h-5 w-5 shrink-0" aria-hidden />
      </button>
    </div>
  )
}
