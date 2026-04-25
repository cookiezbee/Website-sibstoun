import * as React from 'react'

export function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 12L44 12" stroke="currentColor" strokeWidth="4" />
      <path d="M4 24L44 24" stroke="currentColor" strokeWidth="4" />
      <path d="M4 36L44 36" stroke="currentColor" strokeWidth="4" />
    </svg>
  )
}

