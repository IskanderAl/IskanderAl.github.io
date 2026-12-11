import { EvaStatusPlate } from '@/components/evangelion/sync/status-plate'
import { useEffect, useRef } from 'react'
import { profile, type Mode } from './content'
import { identMap } from './identMap'

/**
 * The portrait ships as shuffled tiles (public/ident.jpg, see
 * tools/scramble-portrait.py). This puts the tiles back in order on the
 * canvases, so the page never holds the picture as a saveable <img>.
 */
function useIdentCanvases(src: string) {
  const refs = useRef<(HTMLCanvasElement | null)[]>([])
  useEffect(() => {
    const img = new Image()
    img.onload = () => {
      const { tile, width, slots } = identMap
      const cols = width / tile
      for (const canvas of refs.current) {
        const ctx = canvas?.getContext('2d')
        if (!ctx) continue
        slots.forEach((slot, i) => {
          ctx.drawImage(
            img,
            (slot % cols) * tile, Math.floor(slot / cols) * tile, tile, tile,
            (i % cols) * tile, Math.floor(i / cols) * tile, tile, tile,
          )
        })
      }
    }
    img.src = src
    return () => { img.onload = null }
  }, [src])
  return (i: number) => (el: HTMLCanvasElement | null) => { refs.current[i] = el }
}

/**
 * Ident card: the halftone portrait as a duotone, cut along a 45° diagonal into two
 * slices with different tints. Tints follow the active mode (see site.css).
 */
export function Portrait({ mode, status }: { mode: Mode; status: string }) {
  const canvasRef = useIdentCanvases(`${import.meta.env.BASE_URL}${profile.photo}`)
  const { width, height } = identMap
  return (
    <figure className="ident" data-mode={mode}>
      <header className="ident__head">
        <span className="ident__jp" aria-hidden="true">個人識別</span>
        <span>PERSONAL IDENT</span>
        <span className="ident__id">ID // {profile.identId}</span>
      </header>

      <div className="ident__frame">
        <div className="ident__slice ident__slice--a">
          <canvas ref={canvasRef(0)} width={width} height={height} role="img" aria-label={`Portrait of ${profile.name}`} />
        </div>
        <div className="ident__slice ident__slice--b" aria-hidden="true">
          <canvas ref={canvasRef(1)} width={width} height={height} />
        </div>
        <svg className="ident__cut" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
          <path d="M100 56.6 L31.6 125" />
          <path d="M100 58.4 L33.4 125" />
        </svg>
        <i className="ident__hazard ident__hazard--tl" aria-hidden="true" />
        <i className="ident__hazard ident__hazard--br" aria-hidden="true" />
        <i className="ident__scan" aria-hidden="true" />
        <span className="ident__tag ident__tag--top">SUBJECT 01 · VERIFIED</span>
        <span className="ident__tag ident__tag--side" aria-hidden="true">確認</span>
        <span className="ident__stamp" aria-hidden="true">機密</span>
        {/* sits on top so a right-click or drag never lands on the canvases */}
        <i className="ident__shield" aria-hidden="true" onContextMenu={(e) => e.preventDefault()} onDragStart={(e) => e.preventDefault()} />
      </div>

      <figcaption className="ident__caption">
        <div className="ident__row">
          <span className="ident__key">NAME</span>
          <span className="ident__val">{profile.name}</span>
        </div>
        <div className="ident__row">
          <span className="ident__key">ROLE</span>
          <span className="ident__val">{profile.role}</span>
          <EvaStatusPlate tone={mode === 'red' ? 'alert' : mode === 'blue' ? 'ok' : 'warn'} label={status} />
        </div>
      </figcaption>
    </figure>
  )
}
