import { CARD_TITLE_CLASS } from '../../lib/cardTypography'
import { cn } from '../../lib/utils'
import { Button } from './Button'

export type MaterialCardProps = {
  image: string
  category: string
  title: string
  onLearnMore?: () => void
}

export function MaterialCard({
  image,
  category,
  title,
  onLearnMore,
}: MaterialCardProps) {
  return (
    <article className="flex h-full min-h-0 flex-col gap-s rounded-md border border-border-main bg-bg-section p-m shadow-card sm:gap-m">
      <img
        src={image}
        alt={title}
        className="aspect-[4/3] w-full max-h-[min(100px,32vw)] shrink-0 rounded-sm object-cover min-[400px]:max-h-[120px] min-[540px]:aspect-square min-[540px]:max-h-none"
        loading="lazy"
      />

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 shrink-0">
          <p className="text-mini font-semibold uppercase leading-none text-text-muted sm:text-caption">
            {category}
          </p>
          <h3 className={cn(CARD_TITLE_CLASS, 'mt-s line-clamp-3 sm:mt-m')}>{title}</h3>
        </div>
        <div className="min-h-m w-full flex-1" aria-hidden="true" />
        <Button variant="secondary" className="w-full shrink-0" onClick={onLearnMore}>
          УЗНАТЬ БОЛЬШЕ
        </Button>
      </div>
    </article>
  )
}

