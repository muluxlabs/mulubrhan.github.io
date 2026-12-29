"use client"

import { useEffect, useRef, useState } from "react"
import { X } from "lucide-react"
import { rally } from "@/lib/content"

const TO_WIN = 5
const PH = 58 // paddle height
type Result = "" | "won" | "lost"

/** The ball on the footer line. Click it and you're playing the champion. */
export default function Rally() {
  const [playing, setPlaying] = useState(false)
  const ballRef = useRef<HTMLButtonElement>(null)
  return playing ? (
    <Table
      onClose={() => {
        setPlaying(false)
        requestAnimationFrame(() => ballRef.current?.focus({ preventScroll: true }))
      }}
    />
  ) : (
    <div className="relative h-0">
      <button
        ref={ballRef}
        type="button"
        onClick={() => setPlaying(true)}
        aria-label="Play a quick table tennis rally"
        className="group absolute bottom-0 right-6 flex items-end gap-3 pl-3 pt-6 sm:right-16"
      >
        <span className="hand pb-2 text-xl text-fg-mute transition-colors group-hover:text-accent">{rally.invite}</span>
        <span className="rally-ball block h-5 w-5 rounded-full" />
      </button>
    </div>
  )
}

function Table({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [score, setScore] = useState<[number, number]>([0, 0])
  const [result, setResult] = useState<Result>("")
  const [round, setRound] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    canvas.focus({ preventScroll: true })
    canvas.scrollIntoView({ block: "nearest" })

    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let you = 0
    let champ = 0
    let over = false
    let me = 0
    let him = 0
    let wobble = 0
    let keys = 0
    let serveIn = 0.9
    let hits = 0
    const ball = { x: 0, y: 0, vx: 0, vy: 0 }

    const size = () => {
      const oldW = w
      const oldH = h
      w = canvas.clientWidth
      h = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!oldW) {
        me = him = h / 2
        ball.x = w / 2
        ball.y = h / 2
      } else {
        me *= h / oldH
        him *= h / oldH
        ball.x *= w / oldW
        ball.y *= h / oldH
      }
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(canvas)

    const inset = 16
    const pace = () => Math.max(260, Math.min(w * 0.55, 520)) * (1 + Math.min(hits, 14) * 0.06)
    let toChamp = true
    const serve = () => {
      hits = 0
      ball.x = w / 2
      ball.y = h / 2
      ball.vx = pace() * (toChamp ? 1 : -1)
      ball.vy = (Math.random() - 0.5) * 160
    }
    const hit = (paddle: number, dir: 1 | -1) => {
      hits++
      const off = (ball.y - paddle) / (PH / 2)
      ball.vx = pace() * dir
      ball.vy = off * pace() * 0.75
      // How far off the champion reads the next ball; long rallies get harder for both.
      wobble = (Math.random() - 0.5) * (PH + Math.min(hits, 14) * 5)
    }
    const point = (mine: boolean) => {
      if (mine) you++
      else champ++
      setScore([you, champ])
      toChamp = mine
      ball.x = w / 2
      ball.y = h / 2
      ball.vx = ball.vy = 0
      if (you >= TO_WIN || champ >= TO_WIN) {
        over = true
        setResult(you > champ ? "won" : "lost")
      } else serveIn = 0.8
    }

    const update = (dt: number) => {
      me += keys * 380 * dt
      me = Math.max(PH / 2, Math.min(h - PH / 2, me))
      const aim = ball.vx > 0 ? ball.y + wobble : h / 2
      const reach = 300 * dt
      him += Math.max(-reach, Math.min(reach, aim - him))
      him = Math.max(PH / 2, Math.min(h - PH / 2, him))
      if (over) return
      if (serveIn > 0) {
        serveIn -= dt
        if (serveIn <= 0) serve()
        return
      }
      const px = ball.x
      ball.x += ball.vx * dt
      ball.y += ball.vy * dt
      if (ball.y < 7) {
        ball.y = 7
        ball.vy = Math.abs(ball.vy)
      } else if (ball.y > h - 7) {
        ball.y = h - 7
        ball.vy = -Math.abs(ball.vy)
      }
      const left = inset + 13
      const right = w - inset - 13
      if (ball.vx < 0 && px >= left && ball.x < left && Math.abs(ball.y - me) < PH / 2 + 7) {
        ball.x = left
        hit(me, 1)
      } else if (ball.vx > 0 && px <= right && ball.x > right && Math.abs(ball.y - him) < PH / 2 + 7) {
        ball.x = right
        hit(him, -1)
      }
      if (ball.x < -12) point(false)
      else if (ball.x > w + 12) point(true)
    }

    const draw = () => {
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()
      ctx.fillStyle = accent
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = "rgba(255,253,248,.5)"
      ctx.fillRect(0, h / 2 - 0.5, w, 1)
      ctx.fillStyle = "rgba(255,253,248,.85)"
      ctx.fillRect(w / 2 - 1.5, 0, 3, h)
      ctx.fillStyle = "#221d17"
      ctx.beginPath()
      ctx.roundRect(inset, me - PH / 2, 7, PH, 4)
      ctx.roundRect(w - inset - 7, him - PH / 2, 7, PH, 4)
      ctx.fill()
      if (over) return
      ctx.fillStyle = "rgba(34,29,23,.22)"
      ctx.beginPath()
      ctx.arc(ball.x + 3, ball.y + 5, 7, 0, 7)
      ctx.fill()
      ctx.fillStyle = "#fffdf8"
      ctx.beginPath()
      ctx.arc(ball.x, ball.y, 7, 0, 7)
      ctx.fill()
    }

    const frame = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.033) : 0
      last = t
      update(dt)
      draw()
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const move = (e: PointerEvent) => {
      me = e.clientY - canvas.getBoundingClientRect().top
    }
    const down = (e: KeyboardEvent) => {
      if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return
      e.preventDefault()
      keys = e.key === "ArrowUp" ? -1 : 1
    }
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") keys = 0
    }
    const blur = () => (keys = 0)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerdown", move)
    canvas.addEventListener("keydown", down)
    canvas.addEventListener("keyup", up)
    canvas.addEventListener("blur", blur)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerdown", move)
      canvas.removeEventListener("keydown", down)
      canvas.removeEventListener("keyup", up)
      canvas.removeEventListener("blur", blur)
    }
  }, [round])

  return (
    <div
      className="fade-up mx-auto max-w-page px-5 pt-10 sm:px-8"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="hand text-2xl text-fg-dim" aria-live="polite">
          you {score[0]} : {score[1]} {rally.opponent}
        </p>
        <button type="button" onClick={onClose} aria-label="Stop playing" className="grid h-9 w-9 place-items-center rounded-full border hairline text-fg">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="relative overflow-hidden rounded-xl border-4 border-card shadow-lg">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          aria-label={`Table tennis, first to ${TO_WIN}. Move your bat with the mouse, a finger, or the up and down arrow keys.`}
          className="block h-56 w-full touch-none sm:h-72"
        />
        {result && (
          <div className="fade-up absolute inset-0 grid place-items-center bg-card/90 p-6 text-center" role="status">
            <div>
              <p className="font-serif text-2xl text-fg sm:text-3xl">{rally[result]}</p>
              <button
                type="button"
                onClick={() => {
                  setScore([0, 0])
                  setResult("")
                  setRound((r) => r + 1)
                }}
                className="hand mt-4 text-2xl text-accent underline underline-offset-4"
              >
                rematch?
              </button>
            </div>
          </div>
        )}
      </div>
      <p className="mt-3 text-[13px] text-fg-mute">First to {TO_WIN}. Mouse, finger or ↑ ↓. Your bat is on the left.</p>
    </div>
  )
}
