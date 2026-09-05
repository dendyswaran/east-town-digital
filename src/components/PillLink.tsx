import { ComponentProps } from 'react'

type PillVariant = 'solid' | 'ghost'

interface PillLinkProps extends ComponentProps<'a'> {
  variant?: PillVariant
}

export function PillLink({ variant = 'solid', className = '', children, ...props }: PillLinkProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-normal transition-colors'

  const variantStyles: Record<PillVariant, string> = {
    /* Dark theme: solid = white pill on black; ghost = white outline */
    solid: 'bg-headline text-canvas hover:bg-headline/90',
    ghost: 'border border-hairline bg-transparent text-headline hover:bg-raised',
  }

  return (
    <a className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}
