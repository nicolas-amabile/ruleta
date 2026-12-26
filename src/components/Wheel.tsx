import { useRef, useState } from 'react'
import {
  RADIUS,
  sliceCenterAngle,
  slicePath,
  sliceColor,
  targetRotation,
  truncate,
} from '../lib/wheel'
import type { Item } from '../types'

interface WheelProps {
  items: Item[]
}

const SPIN_MS = 4000

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

export function Wheel({ items }: WheelProps) {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [resultId, setResultId] = useState<string | null>(null)
  const pendingWinner = useRef<string | null>(null)
  const [instant, setInstant] = useState(false)

  const count = items.length
  const canSpin = count >= 2 && !spinning
  // The result only counts while the winning item still exists in the list.
  const result = items.find((item) => item.id === resultId) ?? null

  function spin() {
    const winnerIndex = Math.floor(Math.random() * count)
    const winner = items[winnerIndex]
    if (!winner) return
    const reduce = prefersReducedMotion()
    setInstant(reduce)
    setResultId(null)
    setRotation((current) => targetRotation(current, winnerIndex, count))
    if (reduce) {
      setResultId(winner.id)
    } else {
      pendingWinner.current = winner.id
      setSpinning(true)
    }
  }

  function handleTransitionEnd() {
    if (!spinning) return
    setSpinning(false)
    setResultId(pendingWinner.current)
  }

  const fontSize = count <= 8 ? 6 : count <= 12 ? 5.5 : 5

  return (
    <div className="wheel">
      <div className="wheel__stage">
        <svg
          viewBox="-108 -108 216 216"
          className="wheel__svg"
          aria-hidden="true"
          focusable="false"
        >
          <g
            className="wheel__disc"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: instant
                ? 'none'
                : `transform ${SPIN_MS}ms cubic-bezier(0.17, 0.67, 0.12, 1)`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {count === 0 && <circle r={RADIUS} fill="#e5e7eb" />}
            {count === 1 && <circle r={RADIUS} fill={sliceColor(0, 1)} />}
            {count >= 2 &&
              items.map((item, index) => (
                <path
                  key={item.id}
                  d={slicePath(index, count)}
                  fill={sliceColor(index, count)}
                  stroke="#ffffff"
                  strokeWidth="0.6"
                />
              ))}
            {items.map((item, index) => (
              <text
                key={item.id}
                transform={`rotate(${sliceCenterAngle(index, count) - 90})`}
                x={RADIUS - 8}
                y="0"
                textAnchor="end"
                dominantBaseline="central"
                fontSize={fontSize}
                fill="#ffffff"
                fontWeight="500"
              >
                {truncate(item.label, 18)}
              </text>
            ))}
          </g>
          <polygon points="-6,-108 6,-108 0,-92" fill="#111827" />
        </svg>

        <button
          type="button"
          className="wheel__hub"
          aria-label="Girar la ruleta"
          onClick={spin}
          disabled={!canSpin}
        >
          {spinning ? '…' : result ? <strong>{result.label}</strong> : 'Girar'}
        </button>
      </div>

      <p className="wheel__hint" hidden={count >= 2}>
        Agregá al menos 2 opciones para girar.
      </p>

      <div className="visually-hidden" role="status" aria-live="polite">
        {result ? `Salió ${result.label}` : ''}
      </div>
    </div>
  )
}
