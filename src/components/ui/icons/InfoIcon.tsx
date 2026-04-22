import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function InfoIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M24 4C35.0457 4 44 12.9543 44 24C44 35.0457 35.0457 44 24 44C12.9543 44 4 35.0457 4 24C4 12.9543 12.9543 4 24 4ZM22 21.1309V36H26V21.1309H22ZM22 13.3047V18.1738H26V13.3047H22Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="0"
      />
    </svg>
  )
}
