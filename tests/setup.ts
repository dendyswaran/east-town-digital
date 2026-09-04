import '@testing-library/jest-dom/vitest'
import React from 'react'
import { vi } from 'vitest'

vi.mock('next/image', () => ({
  default: ({
    src,
    alt,
    priority: _priority,
    ...rest
  }: {
    src: string | { src: string }
    alt: string
    priority?: boolean
    width?: number
    height?: number
    className?: string
  }) => {
    const resolved = typeof src === 'string' ? src : src.src
    return React.createElement('img', { src: resolved, alt, ...rest })
  },
}))
