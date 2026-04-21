import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function ClockIcon(props: IconProps) {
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
        d="M8.00049 1.33337C11.6822 1.33355 14.6665 4.31858 14.6665 8.00037C14.6663 11.682 11.6821 14.6662 8.00049 14.6664C4.3187 14.6664 1.33367 11.6821 1.3335 8.00037C1.3335 4.31847 4.31859 1.33337 8.00049 1.33337ZM8.00049 3.99939C7.63241 3.99939 7.33367 4.29834 7.3335 4.66638V8.27576L10.0288 10.9711C10.2892 11.2314 10.7118 11.2314 10.9722 10.9711C11.2319 10.7108 11.232 10.2889 10.9722 10.0287L8.66748 7.724V4.66638C8.6673 4.29845 8.36842 3.99957 8.00049 3.99939Z"
        fill="currentColor"
      />
    </svg>
  )
}
