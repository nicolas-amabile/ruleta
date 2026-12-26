import { describe, expect, it } from 'vitest'
import { sliceCenterAngle, targetRotation } from './wheel'

describe('targetRotation', () => {
  it.each([
    [0, 0, 7],
    [3, 7, 18],
    [6, 7, 7],
    [2, 4, 4],
  ])(
    'leaves the winner center under the pointer (start %i, winner %i of %i)',
    (_n, winner, count) => {
      for (const start of [0, 123.4, 1000]) {
        const final = targetRotation(start, winner, count)
        const pointerAngle =
          (((sliceCenterAngle(winner, count) + final) % 360) + 360) % 360
        expect(Math.min(pointerAngle, 360 - pointerAngle)).toBeCloseTo(0, 6)
        expect(final).toBeGreaterThanOrEqual(start + 5 * 360)
      }
    },
  )
})
