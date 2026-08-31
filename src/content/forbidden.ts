export const FORBIDDEN_NAMES = [
  'BP3IP',
  'DKPPU',
  'Pertamina',
  'PGN',
  'Synapxe',
  'Healix',
  'Deloitte',
  'Deloitte Lab',
  'MONIKA',
  'SAKTI',
  'PT. Mitra Mandiri Informatika',
] as const

export type ForbiddenName = (typeof FORBIDDEN_NAMES)[number]
