import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from '@radix-ui/react-slot'

import { cn } from '../../lib/utils'

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center whitespace-nowrap transition-all duration-200',
    'focus-visible:outline-none disabled:pointer-events-none font-semibold uppercase rounded-sm active:scale-[0.98]',
    'text-caption sm:text-body',
  ].join(' '),
  {
    variants: {
      variant: {
        primary: [
          'bg-primary text-bg-section',
          'py-sm px-l min-[400px]:py-m min-[400px]:px-xl',
          'font-medium',
          'hover:bg-primary-hover',
          'active:ring-2 active:ring-border-focus active:ring-offset-2',
          'disabled:bg-disabled disabled:text-text-disabled',
        ].join(' '),

        secondary: [
          'bg-transparent border border-border-main text-primary',
          'py-sm px-l min-[400px]:py-m min-[400px]:px-xl',
          'hover:border-primary-hover hover:text-primary-hover',
          'active:ring-2 active:ring-inset active:ring-border-focus active:border-transparent',
          'disabled:border-disabled disabled:text-disabled',
        ].join(' '),

        ghost: [
          'bg-transparent text-primary border border-transparent',
          'py-sm min-[400px]:py-m',
          'hover:text-primary-hover',
          'active:no-underline active:text-primary',
          'disabled:text-disabled',
        ].join(' '),
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, type = 'button', asChild, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant }), className)}
        {...(!asChild ? { type } : null)}
        {...props}
      />
    )
  },
)

Button.displayName = 'Button'

export { buttonVariants }