import { Button } from './Button'

export type NewsCardProps = {
  date: string
  title: string
  description: string
}

export function NewsCard({ date, title, description }: NewsCardProps) {
  return (
    <article className="bg-bg-section rounded-md overflow-hidden shadow-card flex flex-col h-full border border-border-main">
      <img
        src="/src/images/news/News.jpg"
        alt={title}
        className="w-full aspect-square object-cover"
        loading="lazy"
      />

      <div className="p-l flex flex-col flex-1">
        <p className="text-caption text-text-muted mb-s">{date}</p>
        <h3 className="text-h3 font-semibold text-text-main leading-tight">
          {title}
        </h3>
        <p className="mt-m text-body text-text-muted line-clamp-3">
          {description}
        </p>

        <div className="mt-auto pt-l">
          <Button variant="ghost" className="!py-0">
            ПОДРОБНЕЕ
          </Button>
        </div>
      </div>
    </article>
  )
}
