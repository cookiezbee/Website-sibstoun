import * as React from 'react'
import { useNavigate } from '@tanstack/react-router'

import { formatNewsDateRu, isVideoMediaUrl } from '../../lib/newsHtml'
import { deleteWebsiteNews } from '../../lib/api'
import { getValidAccessToken, tokenHasWebsiteManageScope } from '../../lib/auth'
import { getWebsiteCompanyUuid } from '../../lib/websiteConfig'
import { iconControlClassName, iconHitButtonClassName } from '../../lib/iconClasses'
import { modalDialogActionButtonClass, modalDialogMenuItemClass } from '../../lib/modalDialogButtons'
import { cn } from '../../lib/utils'
import { CloseIcon } from './icons/CloseIcon'
import { DotsVerticalIcon } from './icons/DotsVerticalIcon'

export type NewsDetailModalItem = {
  uuid: string
  title: string
  descriptionHtml: string
  mediaUrl: string
  createdAtIso: string
}

export type NewsDetailModalProps = {
  open: boolean
  onClose: () => void
  news: NewsDetailModalItem | null
  onChanged?: () => void
  canManageOverride?: boolean
}

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23EAEBEA'/%3E%3C/svg%3E"

export function NewsDetailModal({ open, onClose, news, onChanged, canManageOverride }: NewsDetailModalProps) {
  const navigate = useNavigate()
  const companyUuid = getWebsiteCompanyUuid()
  const accessToken = getValidAccessToken()
  const canManage =
    typeof canManageOverride === 'boolean'
      ? canManageOverride
      : accessToken
        ? tokenHasWebsiteManageScope(accessToken, companyUuid)
        : false

  const [menuOpen, setMenuOpen] = React.useState(false)
  const [confirmDeleteOpen, setConfirmDeleteOpen] = React.useState(false)
  const [isDeleting, setIsDeleting] = React.useState(false)
  const [deleteError, setDeleteError] = React.useState<string | null>(null)
  const menuRootRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmDeleteOpen) {
          setConfirmDeleteOpen(false)
          setDeleteError(null)
          return
        }
        if (menuOpen) {
          setMenuOpen(false)
          return
        }
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, confirmDeleteOpen, menuOpen])

  React.useEffect(() => {
    if (!menuOpen) return

    const onPointerDown = (e: PointerEvent) => {
      const root = menuRootRef.current
      if (!root) return
      const target = e.target
      if (target instanceof Node && root.contains(target)) return
      setMenuOpen(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [menuOpen])

  React.useEffect(() => {
    if (!open) return

    const { body, documentElement } = document
    const prevOverflow = body.style.overflow
    const prevPaddingRight = body.style.paddingRight

    const scrollbarWidth = window.innerWidth - documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPaddingRight
    }
  }, [open])

  if (!open || !news) return null

  const dateLabel = formatNewsDateRu(news.createdAtIso)
  const video = isVideoMediaUrl(news.mediaUrl)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-m py-xxl"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-detail-title"
    >
      <div className="flex w-full min-h-0 max-w-[720px] flex-col items-center justify-center">
        <div className="relative isolate flex max-h-[calc(min(100vh,100dvh)-8rem)] w-full flex-col overflow-visible rounded-lg bg-bg-section shadow-modal">
          <div className="relative z-[100] flex items-center justify-end gap-s rounded-t-lg bg-bg-section px-l py-l">
            {canManage ? (
              <div className="relative" ref={menuRootRef}>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen((v) => !v)
                    setDeleteError(null)
                  }}
                  className={iconHitButtonClassName}
                  aria-label="Действия"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                >
                  <DotsVerticalIcon className={iconControlClassName} />
                </button>

                {menuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 z-[110] mt-xs min-w-[16.5rem] max-w-[min(calc(100vw-2rem),22rem)] rounded-md border border-border-main bg-bg-section overflow-hidden"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      className={cn(
                        modalDialogMenuItemClass,
                        'py-m hover:bg-disabled',
                      )}
                      onClick={async () => {
                        setMenuOpen(false)
                        onClose()
                        try {
                          await navigate({ to: '/news', search: { edit: news.uuid } as never })
                        } catch {
                          window.location.assign(`/news?edit=${encodeURIComponent(news.uuid)}`)
                        }
                      }}
                    >
                      Редактировать
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      className={cn(
                        modalDialogMenuItemClass,
                        'py-m text-error hover:bg-disabled',
                      )}
                      onClick={() => {
                        setMenuOpen(false)
                        setConfirmDeleteOpen(true)
                        setDeleteError(null)
                      }}
                    >
                      Удалить
                    </button>
                  </div>
                ) : null}
              </div>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className={iconHitButtonClassName}
              aria-label="Закрыть"
            >
              <CloseIcon className={iconControlClassName} />
            </button>
          </div>

          <div className="news-modal-scroll min-h-0 flex-1 overflow-y-auto pl-xxl pr-xxl pb-xl pt-0 mb-l">
            <h2 id="news-detail-title" className="text-h2 font-bold text-text-main leading-tight">
              {news.title}
            </h2>

            <div
              className={cn(
                'mt-l text-body text-text-main',
                '[&_a]:text-primary [&_a]:underline [&_p]:mb-m [&_p:last-child]:mb-0',
                '[&_ul]:mb-m [&_ul]:list-outside [&_ul]:list-disc [&_ul]:ps-6',
                '[&_ol]:mb-m [&_ol]:list-outside [&_ol]:list-decimal [&_ol]:ps-6',
                '[&_li>p:first-child]:m-0 [&_li>p:first-child]:inline',
                '[&_li>p:not(:first-child)]:mt-m [&_li>p:not(:first-child)]:block',
                '[&_li>div:first-child]:m-0 [&_li>div:first-child]:inline',
                '[&_li>div:not(:first-child)]:mt-m [&_li>div:not(:first-child)]:block',
                '[&_strong]:font-semibold [&_b]:font-semibold',
                '[&_em]:italic [&_i]:italic',
                '[&_u]:underline',
              )}
              dangerouslySetInnerHTML={{ __html: news.descriptionHtml }}
            />

            <div className="mt-xl w-full overflow-hidden">
              {video ? (
                <video
                  src={news.mediaUrl}
                  className="block max-h-[min(260px,36vh)] w-full object-contain object-left md:max-h-[min(320px,40vh)]"
                  controls
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={news.mediaUrl}
                  alt=""
                  className="block w-full max-h-[min(260px,36vh)] object-contain object-left md:max-h-[min(320px,40vh)]"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE
                  }}
                />
              )}
            </div>

            <p className="mt-xl border-t border-border-main pt-l text-caption text-text-muted">{dateLabel}</p>
          </div>
        </div>
      </div>

      {confirmDeleteOpen ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-m py-xxl"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) {
              setConfirmDeleteOpen(false)
              setDeleteError(null)
            }
          }}
        >
          <div className="w-full max-w-[520px] rounded-lg bg-bg-section shadow-modal border border-border-main p-xl">
            <h3 id="confirm-delete-title" className="text-h3 font-semibold text-text-main">
              Точно удалить эту новость?
            </h3>
            <p className="mt-sm text-body text-text-muted">
              Это действие нельзя отменить.
            </p>

            {deleteError ? <div className="mt-m text-caption text-error">{deleteError}</div> : null}

            <div className="mt-xl flex items-center justify-end gap-s">
              <button
                type="button"
                className={cn(
                  modalDialogActionButtonClass,
                  'bg-disabled text-text-main hover:opacity-90',
                )}
                disabled={isDeleting}
                onClick={() => {
                  setConfirmDeleteOpen(false)
                  setDeleteError(null)
                }}
              >
                Отмена
              </button>

              <button
                type="button"
                className={cn(
                  modalDialogActionButtonClass,
                  'bg-error text-bg-section hover:opacity-90',
                )}
                disabled={isDeleting || !accessToken}
                onClick={async () => {
                  if (!accessToken) return
                  setIsDeleting(true)
                  setDeleteError(null)
                  try {
                    await deleteWebsiteNews({ companyUuid, newsUuid: news.uuid, accessToken })
                    setConfirmDeleteOpen(false)
                    onClose()
                    onChanged?.()
                  } catch (err) {
                    setDeleteError(err instanceof Error ? err.message : 'Не удалось удалить новость')
                  } finally {
                    setIsDeleting(false)
                  }
                }}
              >
                {isDeleting ? 'Удаление…' : 'Удалить'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
