import { createRoute, useNavigate } from '@tanstack/react-router'
import * as React from 'react'
import { Route as RootRoute } from './__root'

import { Button } from '../components/ui/Button'
import { EyeClosedIcon } from '../components/ui/icons/EyeClosedIcon'
import { EyeOpenIcon } from '../components/ui/icons/EyeOpenIcon'
import { iconControlClassName } from '../lib/iconClasses'
import { cn } from '../lib/utils'
import { Input } from '../components/ui/Input'
import { setAccessToken } from '../lib/auth'
import { safeLoginRedirect } from '../lib/loginRedirect'

async function messageFromLoginResponse(response: Response): Promise<string> {
  let body: { code?: string } | null = null
  try {
    body = (await response.json()) as { code?: string }
  } catch {
  }
  const code = body?.code
  if (code === 'invalid_credentials') return 'Неверный логин или пароль'
  if (code === 'max_active_sessions_reached') {
    return 'Слишком много активных сессий. Завершите вход на другом устройстве.'
  }
  if (code) return `Не удалось войти: ${code.replaceAll('_', ' ')}`
  if (response.status === 401) return 'Неверный логин или пароль'
  return 'Не удалось войти. Попробуйте позже.'
}

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'login',
  validateSearch: (search) => {
    const s = search as Record<string, unknown>
    const raw = typeof s.redirect === 'string' && s.redirect.trim() ? s.redirect : '/'
    const redirect = safeLoginRedirect(raw)
    return { redirect }
  },
  component: LoginPage,
})

function LoginPage() {
  const navigate = useNavigate()
  const { redirect } = Route.useSearch()

  const [login, setLogin] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [ok, setOk] = React.useState(false)
  const [showPassword, setShowPassword] = React.useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setOk(false)
    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ login: login.trim(), password }),
      })
      if (!response.ok) {
        throw new Error(await messageFromLoginResponse(response))
      }
      const data = (await response.json()) as { access_token: string }
      if (!data.access_token) throw new Error('Не удалось получить токен')
      setAccessToken(data.access_token)
      setOk(true)
      const nextPath = safeLoginRedirect(redirect)
      try {
        await navigate({ to: nextPath })
      } catch {
        window.location.assign(nextPath)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка входа')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      <section className="w-full bg-bg-section py-xxl">
        <div className="max-w-[560px] mx-auto px-xxl">
          <h1 className="text-h1 font-bold text-text-main">Вход</h1>

          <div className="mt-l flex w-full max-w-full flex-wrap items-center gap-xl">
            <span
              className="text-body font-medium underline decoration-2 underline-offset-8 text-primary-hover normal-case"
              aria-current="true"
            >
              Вход на сайт
            </span>
            <button
              type="button"
              className="text-body font-medium text-text-muted hover:text-primary-hover normal-case bg-transparent border-none cursor-pointer p-0"
            >
              Вход в приложение
            </button>
          </div>

          <form
            className="mt-xl w-full max-w-full rounded-md border border-border-main bg-bg-section p-m shadow-card min-[400px]:p-xl"
            onSubmit={onSubmit}
          >
            <Input
              label="Логин"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
              required
            />

            <div className="mt-l">
              <Input
                label="Пароль"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                suffix={
                  <button
                    type="button"
                    className={cn(
                      'flex size-[length:var(--touch-target-icon)] max-h-full max-w-full shrink-0 items-center justify-center rounded-sm border-0 bg-transparent text-primary hover:text-primary-hover cursor-pointer',
                      'min-[400px]:size-auto min-[400px]:min-h-0 min-[400px]:min-w-0 min-[400px]:p-0',
                    )}
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  >
                    {showPassword ? (
                      <EyeClosedIcon className={iconControlClassName} />
                    ) : (
                      <EyeOpenIcon className={iconControlClassName} />
                    )}
                  </button>
                }
              />
            </div>

            {error ? <div className="mt-m text-caption text-error">{error}</div> : null}
            {ok ? <div className="mt-m text-caption text-primary">Успешно.</div> : null}

            <Button
              type="submit"
              variant="primary"
              className="mt-xl w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Входим…' : 'Войти'}
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
