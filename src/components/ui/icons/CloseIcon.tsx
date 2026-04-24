import * as React from 'react'

export function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 4L20 20M4 20L20 4"
        stroke="currentColor"
        strokeWidth="2.5"
      />
    </svg>
  )
}

