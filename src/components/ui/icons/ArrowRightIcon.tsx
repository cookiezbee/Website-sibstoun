import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function ArrowRightIcon(props: IconProps) {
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
        d="M2 7.99999H13.6667M13.6667 7.99999L7.4902 2.66666M13.6667 7.99999L7.4902 13.3333"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="square"
      />
    </svg>
  )
}
