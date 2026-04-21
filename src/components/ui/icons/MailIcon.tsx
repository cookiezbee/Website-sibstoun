import * as React from 'react'

export type IconProps = React.SVGProps<SVGSVGElement>

export function MailIcon(props: IconProps) {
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
        fillRule="evenodd"
        clipRule="evenodd"
        d="M14.4966 4.17008C14.4985 3.43239 13.901 2.83337 13.1633 2.83337L2.83333 2.83338C2.09695 2.83338 1.5 3.43033 1.5 4.16671V11.8334C1.5 12.5698 2.09695 13.1667 2.83333 13.1667H13.1439C13.8789 13.1667 14.4754 12.5718 14.4772 11.8367L14.4966 4.17008ZM3.51874 4.45732C3.17191 4.26652 2.74749 4.51744 2.74749 4.91329C2.74749 5.09734 2.8447 5.2677 3.00316 5.36133L7.32922 7.91754C7.74359 8.16239 8.25777 8.16491 8.67452 7.92413L13.1104 5.36128C13.2721 5.26782 13.3718 5.09518 13.3718 4.90836C13.3718 4.51265 12.9494 4.26024 12.6009 4.44769L8.63874 6.57898C8.24044 6.79323 7.76069 6.79097 7.36443 6.57297L3.51874 4.45732Z"
        fill="currentColor"
      />
    </svg>
  )
}
