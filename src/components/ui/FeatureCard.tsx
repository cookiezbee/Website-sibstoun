import * as React from 'react'

type FeatureCardProps = {
  icon: React.ReactNode
  title: string
  description: string
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="bg-bg-section rounded-md shadow-card p-l flex flex-col items-start border border-border-main">
      <div className="mb-m shrink-0">{icon}</div>
      <h3 className="text-h3 font-semibold text-text-main mb-m">{title}</h3>
      <p className="text-body text-text-muted">{description}</p>
    </article>
  )
}
