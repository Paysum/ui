import { cva, type VariantProps } from 'class-variance-authority'

export const badgeVariants = cva(
  'inline-flex min-w-0 max-w-full items-center gap-1 whitespace-normal [overflow-wrap:anywhere] rounded-md border font-medium [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        neutral: 'border-line bg-surface-overlay text-ink-300',
        primary: 'border-transparent bg-primary-subtle text-primary-text',
        success: 'border-line bg-transparent text-success',
        warning: 'border-line bg-transparent text-warning',
        danger: 'border-line bg-transparent text-danger',
        info: 'border-line bg-transparent text-info',
        outline: 'border-line-strong bg-transparent text-ink-300',
      },
      size: {
        sm: 'min-h-[18px] px-1.5 text-[11px] leading-[1.25]',
        default: 'min-h-5 px-1.5 text-xs leading-[1.25]',
      },
    },
    defaultVariants: { variant: 'neutral', size: 'default' },
  },
)

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant']
