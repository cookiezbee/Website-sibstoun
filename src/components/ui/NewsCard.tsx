import { isVideoMediaUrl } from '../../lib/newsHtml'
import { CARD_TITLE_CLASS } from '../../lib/cardTypography'
import { cn } from '../../lib/utils'
import { Button } from './Button'

export type NewsCardProps = {
  date: string
  title: string
  descriptionPreview: string
  imageUrl: string
  onDetailsClick?: () => void
}

export function NewsCard({
  date,
  title,
  descriptionPreview,
  imageUrl,
  onDetailsClick,
}: NewsCardProps) {
  const video = isVideoMediaUrl(imageUrl)

  return (
    <article className="flex h-full min-h-0 flex-col overflow-hidden rounded-md border border-border-main bg-bg-section shadow-card">
      {video ? (
        <video
          src={imageUrl}
          className="aspect-[4/3] w-full max-h-[min(96px,30vw)] shrink-0 object-cover min-[400px]:max-h-[120px] min-[540px]:aspect-square min-[540px]:max-h-none"
          muted
          playsInline
          preload="metadata"
          aria-label={title}
        />
      ) : (
        <img
          src={imageUrl}
          alt={title}
          className="aspect-[4/3] w-full max-h-[min(96px,30vw)] shrink-0 object-cover min-[400px]:max-h-[120px] min-[540px]:aspect-square min-[540px]:max-h-none"
          loading="lazy"
        />
      )}

      <div className="flex min-h-0 flex-1 flex-col p-m sm:p-l">
        <p className="mb-xs shrink-0 text-mini text-text-muted sm:mb-s sm:text-caption">{date}</p>
        <h3 className={cn(CARD_TITLE_CLASS, 'line-clamp-3 shrink-0')}>{title}</h3>
        <p className="mt-s line-clamp-2 shrink-0 text-caption text-text-muted sm:line-clamp-3 sm:mt-m sm:text-body">
          {descriptionPreview}
        </p>

        <div className="min-h-m w-full flex-1" aria-hidden="true" />

        <div className="shrink-0 pt-m sm:pt-l">
          <Button
            type="button"
            variant="ghost"
            className="!py-0"
            onClick={onDetailsClick}
          >
            ПОДРОБНЕЕ
          </Button>
        </div>
      </div>
    </article>
  )
}
