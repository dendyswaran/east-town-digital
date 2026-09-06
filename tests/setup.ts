import '@testing-library/jest-dom/vitest'
import React from 'react'
import { vi } from 'vitest'

// GSAP ScrollTrigger calls matchMedia at plugin register time (module import).
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

class MockIO {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  constructor(_cb: IntersectionObserverCallback) {}
}
vi.stubGlobal('IntersectionObserver', MockIO)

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
