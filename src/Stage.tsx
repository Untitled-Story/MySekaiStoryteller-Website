import { useCallback, useEffect, useState, type JSX } from 'react'

const TYPE_INTERVAL_MS = 42
const LINE_HOLD_MS = 3200

interface Mote {
  x: number
  size: number
  color: string
  duration: number
  delay: number
}

const MOTE_COLORS: string[] = ['#f4a6b5', '#7fd8ff', '#5fdc7a', '#ffffff']
const MOTES: Mote[] = Array.from({ length: 16 }, (_: unknown, i: number): Mote => ({
  x: (i * 37 + 11) % 100,
  size: 8 + ((i * 7) % 5) * 5,
  color: MOTE_COLORS[i % MOTE_COLORS.length],
  duration: 16 + ((i * 5) % 9) * 3,
  delay: (i * 4) % 24
}))

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** The hero: a story scene with the mascot on stage and a dialogue box that plays the product script. */
export function Stage(props: { speaker: string; script: string[] }): JSX.Element {
  const { speaker, script } = props
  const [reduced] = useState<boolean>(prefersReducedMotion)
  const [line, setLine] = useState<number>(0)
  const [shown, setShown] = useState<number>(reduced ? script[0].length : 0)
  const full: string = script[line % script.length]
  const done: boolean = shown >= full.length
  // The longest line is laid out invisibly so the box keeps one height while lines change.
  const longest: string = script.reduce((a: string, b: string): string => (b.length > a.length ? b : a), '')

  useEffect((): (() => void) => {
    if (reduced) return (): void => {}
    const id: number = window.setTimeout(
      (): void => {
        if (!done) setShown((n: number): number => n + 1)
        else setLine((l: number): number => (l + 1) % script.length)
      },
      done ? LINE_HOLD_MS : TYPE_INTERVAL_MS
    )
    return (): void => window.clearTimeout(id)
  }, [done, shown, reduced, script.length])

  useEffect((): void => {
    setShown(reduced ? full.length : 0)
  }, [line, reduced, full.length])

  // Like the player: a click finishes the current line, the next click moves on.
  const advance = useCallback((): void => {
    if (!done) setShown(full.length)
    else setLine((l: number): number => (l + 1) % script.length)
  }, [done, full.length, script.length])

  return (
    <section className="stage">
      <div className="beams" aria-hidden="true" />
      <div className="motes" aria-hidden="true">
        {MOTES.map(
          (m: Mote, i: number): JSX.Element => (
            <i
              key={i}
              style={{ left: `${m.x}%`, width: m.size, height: m.size, background: m.color, animationDuration: `${m.duration}s`, animationDelay: `-${m.delay}s` }}
            />
          )
        )}
      </div>
      <div className="character" aria-hidden="true">
        <span className="halo" />
        <img src="./icon.png" alt="" width={512} height={512} />
        <span className="floor" />
      </div>

      <button type="button" className="dialogue" onClick={advance}>
        <span className="speaker">{speaker}</span>
        <span className="underline" aria-hidden="true" />
        <span className="sr">{full}</span>
        <span className="line" aria-hidden="true">
          <span className="reserve">{longest}</span>
          <span className="typed">{full.slice(0, shown)}</span>
        </span>
        <span className={`advance${done ? ' ready' : ''}`} aria-hidden="true" />
      </button>
    </section>
  )
}
