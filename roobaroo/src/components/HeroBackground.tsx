import { useEffect, useRef } from "react"

const TRAIL = 5 // how many glows follow the cursor

// The Home page background: purple grid lines around the cursor, and glows that trail behind the cursor.
const HeroBackground = () => {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only for a real mouse, and not for people who turned animations off
    const canMove = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    if (!canMove) return

    const root = box.current!
    const glows = [...root.querySelectorAll<HTMLElement>(".trail")]
    const points = glows.map(() => ({ x: 0, y: 0 }))
    const mouse = { x: 0, y: 0 }
    let started = false
    let frame = 0
    let last = 0

    const draw = (now: number) => {
      // How much of the gap to close in this frame. The same speed on every screen.
      const step = 1 - Math.pow(0.0001, Math.min(0.05, (now - last) / 1000))
      last = now

      // The first glow follows the mouse. Each of the others follows the one in front of it.
      let moving = false
      points.forEach((point, i) => {
        const goal = i === 0 ? mouse : points[i - 1]
        point.x += (goal.x - point.x) * step
        point.y += (goal.y - point.y) * step
        if (Math.abs(goal.x - point.x) + Math.abs(goal.y - point.y) > 0.5) moving = true
        glows[i].style.transform = `translate(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px)`
      })

      // The CSS uses these to colour the grid lines around the cursor.
      // The second glow is used, not the mouse, so it glides.
      const { x, y } = points[1]
      root.style.setProperty("--x", `${x.toFixed(1)}px`)
      root.style.setProperty("--y", `${y.toFixed(1)}px`)

      frame = moving ? requestAnimationFrame(draw) : 0 // rest when everything has caught up
    }

    const follow = (e: PointerEvent) => {
      const { left, top, bottom } = root.getBoundingClientRect()
      const inside = e.clientY >= top && e.clientY <= bottom && !(e.target as Element).closest(".login-scene")
      root.classList.toggle("awake", inside)
      if (!inside) return
      mouse.x = e.clientX - left
      mouse.y = e.clientY - top
      if (!started) {
        // Begin under the mouse, not in the corner
        points.forEach((point) => Object.assign(point, mouse))
        started = true
      }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }
    const sleep = () => root.classList.remove("awake")

    window.addEventListener("pointermove", follow)
    document.documentElement.addEventListener("pointerleave", sleep)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", follow)
      document.documentElement.removeEventListener("pointerleave", sleep)
    }
  }, [])

  return (
    <div ref={box} className="hero-background" aria-hidden="true">
      <span className="hero-lines" />
      {Array.from({ length: TRAIL }, (_, i) => <span key={i} className="trail" />)}
    </div>
  )
}

export default HeroBackground
