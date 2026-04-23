import * as React from 'react'

export function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 5L43 43M5 43L43 5"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  )
}

