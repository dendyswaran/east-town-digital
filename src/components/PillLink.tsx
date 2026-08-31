import { ComponentProps } from 'react'

type PillVariant = 'solid' | 'ghost'

interface PillLinkProps extends ComponentProps<'a'> {
  variant?: PillVariant
}

export function PillLink({ variant = 'solid', className = '', children, ...props }: PillLinkProps) {
  const baseStyles = 'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-normal transition-colors'
  
  const variantStyles: Record<PillVariant, string> = {
    solid: 'bg-headline text-white hover:bg-headline/90',
    ghost: 'bg-raised border border-hairline text-headline hover:bg-panel',
  }

  return (
    <a className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}
