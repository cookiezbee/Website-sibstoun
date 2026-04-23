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
    <article className="bg-bg-section rounded-md shadow-card p-m flex flex-col gap-m border border-border-main">
      <img
        src={image}
        alt={title}
        className="w-full aspect-square object-cover rounded-sm"
        loading="lazy"
      />

      <p className="text-caption font-semibold uppercase text-text-muted leading-none">
        {category}
      </p>
      <h3 className="text-h3 font-bold text-text-main leading-none">{title}</h3>

      <Button variant="secondary" onClick={onLearnMore}>
        УЗНАТЬ БОЛЬШЕ
      </Button>
    </article>
  )
}

