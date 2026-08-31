'use client'

export function GridRules() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 mx-auto hidden max-w-[1180px] px-16 lg:flex"
    >
      <div className="flex h-full w-full justify-between">
        <div className="h-full w-px bg-hairline" />
        <div className="h-full w-px bg-hairline" />
      </div>
    </div>
  )
}
