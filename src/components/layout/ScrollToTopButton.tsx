import * as React from 'react'

import { cn } from '../../lib/utils'
import { iconControlClassName } from '../../lib/iconClasses'
import { Button } from '../ui/Button'
import { ChevronDownIcon } from '../ui/icons/ChevronDownIcon'

export function ScrollToTopButton() {
  const [visible, setVisible] = React.useState(false)
  const [modalOpen, setModalOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    const compute = () => {
      const hasModal = Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'))
      setModalOpen(hasModal)
    }
    compute()
    const obs = new MutationObserver(() => compute())
    obs.observe(document.body, { childList: true, subtree: true, attributes: true })
    return () => obs.disconnect()
  }, [])

  const show = visible && !modalOpen

  return (
    <div
      className={cn(
        'fixed bottom-xl right-xl z-[60] transition-opacity',
        show ? 'opacity-100' : 'opacity-0 pointer-events-none',
      )}
    >
      <Button
        type="button"
        variant="primary"
        className="size-[length:var(--touch-target-icon)] !p-0 rounded-full shadow-modal"
        aria-label="Наверх"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
      >
        <ChevronDownIcon className={cn(iconControlClassName, '-rotate-180 text-bg-section')} />
      </Button>
    </div>
  )
}

