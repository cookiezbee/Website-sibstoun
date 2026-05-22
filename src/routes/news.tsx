import { createRoute, useNavigate } from '@tanstack/react-router'
import * as React from 'react'
import { Route as RootRoute } from './__root'

import { NewsManagerPanel } from '../components/sections/NewsManagerPanel'
import { NewsCard } from '../components/ui/NewsCard'
import { NewsDetailModal, type NewsDetailModalItem } from '../components/ui/NewsDetailModal'
import { Button } from '../components/ui/Button'
import { type WebsiteNews, listWebsiteNews } from '../lib/api'
import { formatNewsDateRu, htmlToPlainTextPreview } from '../lib/newsHtml'
import { useRerenderOnAuthChange } from '../hooks/useRerenderOnAuthChange'
import { getValidAccessToken, tokenHasWebsiteManageScope } from '../lib/auth'
import { getWebsiteCompanyUuid } from '../lib/websiteConfig'

export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: 'news',
  validateSearch: (search: Record<string, unknown>) => {
    const raw = search.edit
    const edit = typeof raw === 'string' && raw.trim() ? raw.trim() : null
    return { edit }
  },
  component: NewsPage,
})

function toModalItem(item: WebsiteNews): NewsDetailModalItem {
  return {
    uuid: item.uuid,
    title: item.header,
    descriptionHtml: item.description,
    mediaUrl: item.url,
    createdAtIso: item.created_at,
  }
}

function NewsPage() {
  useRerenderOnAuthChange()
  const navigate = useNavigate({ from: Route.id })
  const { edit } = Route.useSearch()
  const companyUuid = getWebsiteCompanyUuid()
  const accessToken = getValidAccessToken()
  const isManager = accessToken ? tokenHasWebsiteManageScope(accessToken, companyUuid) : false
  const showManagerPanel = Boolean(isManager && accessToken)
  const managerPanelRef = React.useRef<HTMLDivElement | null>(null)

  const [items, setItems] = React.useState<WebsiteNews[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [modalNews, setModalNews] = React.useState<NewsDetailModalItem | null>(null)

  const load = React.useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await listWebsiteNews({ companyUuid, skip: 0, limit: 200 })
      setItems(res.news)
    } catch (err) {
      setItems([])
      setError(err instanceof Error ? err.message : 'Не удалось загрузить новости')
    } finally {
      setLoading(false)
    }
  }, [companyUuid])

  React.useEffect(() => {
    void load()
  }, [load])

  const errorBlock = error ? (
    <div className="mt-xl rounded-md border border-border-main bg-bg-section p-xl shadow-card">
      <p className="text-body font-medium text-text-main">Ошибка: {error}</p>
      <Button variant="primary" className="mt-m" onClick={() => void load()}>
        Повторить
      </Button>
    </div>
  ) : null

  const loadingBlock = loading ? (
    <div className="mt-xl text-body text-text-muted">Загрузка…</div>
  ) : null

  const showNews = !loading && !error
  const editingItem = React.useMemo(
    () => (edit ? items.find((i) => i.uuid === edit) ?? null : null),
    [edit, items],
  )

  const scrollToManagerPanelTop = React.useCallback(() => {
    const el = managerPanelRef.current
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  React.useEffect(() => {
    if (!showManagerPanel) return
    if (!edit) return
    scrollToManagerPanelTop()
  }, [edit, showManagerPanel, scrollToManagerPanelTop])

  return (
    <div className="mt-xxl mb-xxl flex-1 flex flex-col gap-xxl">
      {showManagerPanel && accessToken ? (
        <section className="w-full bg-bg-section py-xxl">
          <div className="max-w-full mx-auto px-xxl">
            <h1 className="text-h1 font-bold text-text-main">Новости</h1>

            <div ref={managerPanelRef}>
              <NewsManagerPanel
                companyUuid={companyUuid}
                accessToken={accessToken}
                editing={editingItem}
                onScrollToTop={scrollToManagerPanelTop}
                onCancelEdit={() => {
                  scrollToManagerPanelTop()
                  void navigate({
                    search: { edit: null } as never,
                    replace: true,
                  })
                }}
                onChanged={() => {
                  scrollToManagerPanelTop()
                  void load()
                }}
              />
            </div>

            {errorBlock}
            {loadingBlock}
          </div>
        </section>
      ) : (
        <section className="w-full bg-bg-section py-xxl">
          <div className="max-w-full mx-auto px-xxl">
            <h1 className="text-h1 font-bold text-text-main">Новости</h1>
            {errorBlock}
            {loadingBlock}

            {showNews && items.length === 0 ? (
              <p className="mt-xl text-body text-text-muted">Пока нет опубликованных новостей.</p>
            ) : null}

            {showNews && items.length > 0 ? (
              <div className="mt-xl grid grid-cols-2 gap-m min-[540px]:gap-xl lg:grid-cols-4">
                {items.map((item) => (
                  <NewsCard
                    key={item.uuid}
                    date={formatNewsDateRu(item.created_at)}
                    title={item.header}
                    descriptionPreview={htmlToPlainTextPreview(item.description, 220)}
                    imageUrl={item.url}
                    onDetailsClick={() => setModalNews(toModalItem(item))}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {showNews && showManagerPanel ? (
        <section className="w-full bg-bg-section py-xxl">
          <div className="max-w-full mx-auto px-xxl">
            {items.length === 0 ? (
              <p className="text-body text-text-muted">Пока нет опубликованных новостей.</p>
            ) : (
              <div className="grid grid-cols-2 gap-m min-[540px]:gap-xl lg:grid-cols-4">
                {items.map((item) => (
                  <NewsCard
                    key={item.uuid}
                    date={formatNewsDateRu(item.created_at)}
                    title={item.header}
                    descriptionPreview={htmlToPlainTextPreview(item.description, 220)}
                    imageUrl={item.url}
                    onDetailsClick={() => setModalNews(toModalItem(item))}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      ) : null}

      <NewsDetailModal
        open={Boolean(modalNews)}
        onClose={() => setModalNews(null)}
        news={modalNews}
        onChanged={() => {
          void load()
        }}
      />
    </div>
  )
}
