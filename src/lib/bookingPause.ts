// Rentals take no new stays on these nights (both inclusive, Bangkok dates).
// The notice disappears by itself once the last night has passed.
const PAUSE = { from: '2026-12-25', to: '2027-01-15' }

export function isBookingPaused(status: string, now: Date = new Date()): boolean {
  if (status !== 'for_rent') return false
  // en-CA formats as YYYY-MM-DD, which compares correctly as a string.
  const today = now.toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' })
  return today >= PAUSE.from && today <= PAUSE.to
}
