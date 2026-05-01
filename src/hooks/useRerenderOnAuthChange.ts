import * as React from 'react'

import { AUTH_CHANGED_EVENT } from '../lib/auth'

export function useRerenderOnAuthChange(): void {
  const [, bump] = React.useReducer((x: number) => x + 1, 0)
  React.useEffect(() => {
    const onChange = () => bump()
    window.addEventListener(AUTH_CHANGED_EVENT, onChange)
    window.addEventListener('storage', onChange)
    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, onChange)
      window.removeEventListener('storage', onChange)
    }
  }, [])
}
