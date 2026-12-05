import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/cn'

const badgeVariants = cva(
  'inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral: '',
        primary: '',
        success: '',
        warning: '',
        danger: '',
      },
      appearance: {
        solid: '',
        subtle: '',
      },
    },
    compoundVariants: [
      { variant: 'neutral', appearance: 'solid', className: 'bg-foreground text-background' },
      { variant: 'neutral', appearance: 'subtle', className: 'bg-muted text-muted-foreground' },
      { variant: 'primary', appearance: 'solid', className: 'bg-primary text-primary-foreground' },
      { variant: 'primary', appearance: 'subtle', className: 'bg-primary/15 text-primary' },
      { variant: 'success', appearance: 'solid', className: 'bg-success text-success-foreground' },
      { variant: 'success', appearance: 'subtle', className: 'bg-success/15 text-success' },
      { variant: 'warning', appearance: 'solid', className: 'bg-warning text-warning-foreground' },
      { variant: 'warning', appearance: 'subtle', className: 'bg-warning/20 text-warning-foreground dark:text-warning' },
      { variant: 'danger', appearance: 'solid', className: 'bg-danger text-danger-foreground' },
      { variant: 'danger', appearance: 'subtle', className: 'bg-danger/15 text-danger' },
    ],
    defaultVariants: { variant: 'neutral', appearance: 'subtle' },
  },
)

export interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, appearance, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, appearance }), className)} {...props} />
}
