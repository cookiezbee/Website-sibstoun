import type { ReactNode } from 'react'

export interface LegalLayoutProps {
  title: string
  children: ReactNode
}

export function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="w-full my-xxl py-xxl px-xxl">
      <h1 className="text-h1 font-bold text-text-main mb-xl">{title}</h1>
      <div className="flex flex-col gap-m text-body text-text-main">{children}</div>
    </div>
  )
}
