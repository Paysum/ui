import type { InputHTMLAttributes } from 'react'
import { cn } from './utils'

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      data-slot="input"
      className={cn(
        'min-h-[36px] w-full min-w-0 any-pointer-coarse:min-h-[44px] any-pointer-coarse:text-base rounded-lg border border-line-strong bg-input px-3 text-sm text-fg outline-hidden placeholder:text-ink-500 hover:border-line-hover focus:border-[color-mix(in_oklab,var(--ring)_60%,var(--line-strong))] focus:ring-[3px] focus:ring-[color-mix(in_oklab,var(--ring)_14%,transparent)] disabled:pointer-events-none disabled:bg-muted disabled:text-ink-400',
        className,
      )}
      {...props}
    />
  )
}
