import { useRouterState } from '@tanstack/react-router'

import { pathFromRouterLocation } from '../lib/loginRedirect'

export function useReturnToForLogin(): string {
  return useRouterState({
    select: (s) => pathFromRouterLocation(s.location),
  })
}
