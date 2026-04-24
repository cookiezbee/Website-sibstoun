import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function CheckIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M1.3335 7.99998L5.77794 13.1666L14.6668 2.83331"
        stroke="currentColor"
        strokeWidth="1.66667"
      />
    </svg>
  )
}

