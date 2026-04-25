export interface ProcessStep {
  number: string
  title: string
  description: string
}

interface ProcessCardProps {
  step: ProcessStep
}

export function ProcessCard({ step }: ProcessCardProps) {
  return (
    <article className="bg-bg-section rounded-md shadow-[0_10px_0_0_#3B4A3F] border border-border-main p-l">
      <div className="text-[96px] font-extrabold text-primary leading-none">{step.number}</div>
      <h3 className="text-h3 font-semibold text-text-main my-m">{step.title}</h3>
      <p className="text-body font-normal text-text-muted">{step.description}</p>
    </article>
  )
}
