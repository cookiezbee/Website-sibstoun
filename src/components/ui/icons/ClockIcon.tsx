import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function ClockIcon(props: IconProps) {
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
        d="M24 4C35.0457 4 44 12.9543 44 24C44 35.0457 35.0457 44 24 44C12.9543 44 4 35.0457 4 24C4 12.9543 12.9543 4 24 4ZM24 12C22.8954 12 22 12.8954 22 14V24.8281L30.0859 32.9141C30.867 33.6951 32.133 33.6951 32.9141 32.9141C33.6951 32.133 33.6951 30.867 32.9141 30.0859L26 23.1719V14C26 12.8954 25.1046 12 24 12Z"
        fill="currentColor"
      />
    </svg>
  )
}
