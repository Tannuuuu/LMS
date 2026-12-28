import { useEffect, useRef } from "react"

export type Mood = "calm" | "happy" | "sad" | "shy"
export type Watching = "mouse" | "email" | "password" | "away"

// Two eyes. The CSS moves the dark part, and makes them blink.
const Eyes = ({ x, y, gap = 30 }: { x: number; y: number; gap?: number }) => (
  <g className="eyes">
    {[x - gap / 2, x + gap / 2].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={y} r="12" fill="#fff" />
        <circle className="pupil" cx={cx} cy={y} r="6" fill="#2b2140" />
      </g>
    ))}
  </g>
)

const Mouth = ({ x, y, mood }: { x: number; y: number; mood: Mood }) => {
  if (mood === "happy") return <path d={`M${x - 12} ${y - 4}H${x + 12}A12 12 0 0 1 ${x - 12} ${y - 4}Z`} fill="#2b2140" />
  if (mood === "shy") return <circle cx={x} cy={y} r="4" fill="#2b2140" />
  const curve = mood === "sad" ? -8 : 6
  return <path d={`M${x - 9} ${y}Q${x} ${y + curve} ${x + 9} ${y}`} fill="none" stroke="#2b2140" strokeWidth="3.5" strokeLinecap="round" />
}

// Four friends next to the login form: a chat bubble, a pencil, a notebook and the green helper orb.
// They watch the mouse or the box you are typing in, and look away while your password is showing.
// The idea comes from a login concept by Kayak Studio on Dribbble. The characters are our own.
const LoginFriends = ({ watching, mood }: { watching: Watching; mood: Mood }) => {
  const box = useRef<HTMLDivElement>(null)

  // Tell the CSS where the mouse is: -1 is far left or up, 1 is far right or down
  useEffect(() => {
    const follow = (e: PointerEvent) => {
      const { left, top, width, height } = box.current!.getBoundingClientRect()
      const limit = (n: number) => String(Math.max(-1, Math.min(1, n)))
      box.current!.style.setProperty("--mouse-x", limit((e.clientX - left - width / 2) / 300))
      box.current!.style.setProperty("--mouse-y", limit((e.clientY - top - height / 2) / 300))
    }
    window.addEventListener("pointermove", follow)
    return () => window.removeEventListener("pointermove", follow)
  }, [])

  return (
    <div ref={box} aria-hidden="true" className={`friends watch-${watching} ${mood}`}>
      <svg viewBox="0 0 368 300">
        <g className="friend"><g className="lean">
          <path d="M236 124A16 16 0 0 1 252 108H336A16 16 0 0 1 352 124V300H236Z" fill="#f6c391" />
          <path d="M236 124A16 16 0 0 1 252 108H260V300H236Z" fill="#e8a769" />
          <Eyes x={306} y={156} gap={34} />
          <Mouth x={306} y={190} mood={mood} />
        </g></g>
        <g className="friend"><g className="lean">
          <path d="M96 80L132 12L168 80V300H96Z" fill="#815faa" />
          <path d="M96 80L132 12L168 80Q150 92 132 80Q114 92 96 80Z" fill="#f7e3c8" />
          <path d="M121 33L132 12L143 33Q132 40 121 33Z" fill="#4b3567" />
          <Eyes x={132} y={118} />
          <Mouth x={132} y={148} mood={mood} />
        </g></g>
        <g className="friend"><g className="lean">
          <circle cx="200" cy="240" r="62" fill="#93c964" />
          <ellipse cx="178" cy="196" rx="14" ry="7" fill="#fff" opacity="0.5" transform="rotate(-32 178 196)" />
          <Eyes x={204} y={228} gap={34} />
          <Mouth x={204} y={260} mood={mood} />
        </g></g>
        <g className="friend"><g className="lean">
          <path d="M44 250V300M84 250V300" stroke="#a98fd0" strokeWidth="12" />
          <path d="M36 180H92A24 24 0 0 1 116 204V268L98 254H36A24 24 0 0 1 12 230V204A24 24 0 0 1 36 180Z" fill="#cfbcea" />
          <Eyes x={64} y={208} />
          <Mouth x={64} y={234} mood={mood} />
        </g></g>
      </svg>
    </div>
  )
}

export default LoginFriends
