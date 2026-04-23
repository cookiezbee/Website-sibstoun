import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function ProductSliderArrowLeftIcon(props: IconProps) {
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
        d="M34 4L14 24.241L34 44"
        stroke="currentColor"
        strokeWidth="5"
      />
    </svg>
  )
}

