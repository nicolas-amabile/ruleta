export const RADIUS = 100

/** Angle (degrees, clockwise from the top) at the middle of slice `index`. */
export function sliceCenterAngle(index: number, count: number): number {
  return ((index + 0.5) * 360) / count
}

function point(angleDeg: number, radius: number): [number, number] {
  const rad = (angleDeg * Math.PI) / 180
  return [radius * Math.sin(rad), -radius * Math.cos(rad)]
}

/** SVG path for a pie slice starting at the top and going clockwise. */
export function slicePath(index: number, count: number): string {
  const start = (index * 360) / count
  const end = ((index + 1) * 360) / count
  const [x1, y1] = point(start, RADIUS)
  const [x2, y2] = point(end, RADIUS)
  const largeArc = end - start > 180 ? 1 : 0
  return `M0 0L${x1.toFixed(3)} ${y1.toFixed(3)}A${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${x2.toFixed(3)} ${y2.toFixed(3)}Z`
}

export function sliceColor(index: number, count: number): string {
  return `hsl(${Math.round((index * 360) / count)} 62% 38%)`
}

/**
 * Next cumulative rotation (degrees) that leaves the center of `winnerIndex`
 * under the pointer at the top, after `extraTurns` full turns.
 */
export function targetRotation(
  current: number,
  winnerIndex: number,
  count: number,
  extraTurns = 5,
): number {
  const desired = (360 - sliceCenterAngle(winnerIndex, count)) % 360
  const currentMod = ((current % 360) + 360) % 360
  const delta = (desired - currentMod + 360) % 360
  return current + extraTurns * 360 + delta
}

export function truncate(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}
