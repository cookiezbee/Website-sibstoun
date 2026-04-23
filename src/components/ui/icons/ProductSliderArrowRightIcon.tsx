import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function ProductSliderArrowRightIcon(props: IconProps) {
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
        d="M14 44L34 23.759L14 4"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  )
}

