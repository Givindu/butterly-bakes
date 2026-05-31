import { cn } from '@/lib/utils'

/* Soft organic blob shape */
export function Blob({
  className,
  color = 'var(--orange-200)',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn('absolute -z-10', className)}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M44.7,-58.1C57.4,-49.7,66.4,-35.3,70.6,-19.4C74.8,-3.5,74.2,13.9,67.3,28.3C60.3,42.6,47,53.9,32.1,61.4C17.2,68.9,0.7,72.6,-15.9,70.4C-32.6,68.2,-49.4,60.1,-60.3,46.8C-71.2,33.5,-76.1,15,-74.7,-2.6C-73.3,-20.3,-65.6,-37,-53.4,-45.9C-41.2,-54.8,-24.6,-55.9,-8.2,-58.4C8.1,-60.9,32.1,-66.5,44.7,-58.1Z"
        transform="translate(100 100)"
      />
    </svg>
  )
}

/* Cluster of dots */
export function DotCluster({
  className,
  rows = 4,
  cols = 4,
}: {
  className?: string
  rows?: number
  cols?: number
}) {
  const dots = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={6 + c * 16}
          cy={6 + r * 16}
          r={3}
          fill="currentColor"
        />,
      )
    }
  }
  return (
    <svg
      viewBox={`0 0 ${cols * 16} ${rows * 16}`}
      className={cn('text-orange-300', className)}
      aria-hidden="true"
    >
      {dots}
    </svg>
  )
}

/* Hand-drawn squiggle underline */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 24"
      fill="none"
      className={cn('text-primary', className)}
      aria-hidden="true"
    >
      <path
        d="M3 16C40 4 60 4 96 14C132 24 150 24 188 13C226 2 250 6 297 16"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* Star / sparkle doodle */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={cn('text-primary', className)}
      aria-hidden="true"
    >
      <path
        d="M20 2C21 12 28 19 38 20C28 21 21 28 20 38C19 28 12 21 2 20C12 19 19 12 20 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

/* Chocolate ball / dot */
export function ChocoBall({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 60"
      className={cn(className)}
      aria-hidden="true"
    >
      <circle cx="30" cy="30" r="28" fill="var(--orange-500)" />
      <circle cx="22" cy="22" r="7" fill="var(--orange-300)" opacity="0.7" />
    </svg>
  )
}

/* Scatter of chocolate pieces across empty space in a section */
type ScatterItem = {
  type: 'ball' | 'chunk' | 'brownie' | 'crumb'
  className: string
  anim: string
  delay?: string
}

export function ChocoScatter({ items }: { items: ScatterItem[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {items.map((it, i) => {
        const style = it.delay ? { animationDelay: it.delay } : undefined
        const inner =
          it.type === 'ball' ? (
            <ChocoBall className="size-full opacity-80" />
          ) : it.type === 'chunk' ? (
            <ChocoChunk className="size-full opacity-80" />
          ) : it.type === 'brownie' ? (
            <BrowniePiece className="size-full opacity-85" />
          ) : (
            <ChocoCrumb className="size-full opacity-70" />
          )
        return (
          <div key={i} className={cn('absolute', it.className)}>
            <div className={it.anim} style={style}>
              {inner}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* Irregular chocolate chunk */
export function ChocoChunk({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn(className)} aria-hidden="true">
      <path
        d="M10 20L30 8L54 14L58 38L42 56L16 52L6 34Z"
        fill="var(--orange-700)"
      />
      <path
        d="M10 20L30 8L54 14L40 26L18 30Z"
        fill="var(--orange-600)"
      />
      <circle cx="26" cy="38" r="3" fill="var(--orange-500)" opacity="0.6" />
      <circle cx="40" cy="44" r="2" fill="var(--orange-500)" opacity="0.5" />
    </svg>
  )
}

/* Small square brownie piece with glossy top */
export function BrowniePiece({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn(className)} aria-hidden="true">
      <path d="M8 24L32 14L56 24V44L32 54L8 44Z" fill="var(--orange-700)" />
      <path d="M8 24L32 14L56 24L32 34Z" fill="var(--orange-600)" />
      <path d="M8 24L32 34V54L8 44Z" fill="#3a2418" opacity="0.35" />
      <circle cx="26" cy="22" r="2.5" fill="var(--orange-400)" />
      <circle cx="40" cy="25" r="2" fill="var(--orange-400)" />
      <circle cx="34" cy="20" r="1.6" fill="var(--orange-300)" />
    </svg>
  )
}

/* Tiny chocolate crumb / drop */
export function ChocoCrumb({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn(className)} aria-hidden="true">
      <path
        d="M5 9C5 5 9 3 13 4C18 5 21 9 19 14C17 19 11 20 7 17C4 15 5 12 5 9Z"
        fill="var(--orange-600)"
      />
      <circle cx="10" cy="9" r="2" fill="var(--orange-400)" opacity="0.7" />
    </svg>
  )
}

/* Soft chocolate splash for quiet background texture */
export function ChocoSplash({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 180" className={cn(className)} aria-hidden="true">
      <path
        d="M50 88C36 61 55 32 88 34C105 35 114 47 129 43C152 37 177 46 184 70C192 99 169 119 144 123C124 126 115 140 93 139C59 137 63 112 50 88Z"
        fill="#3a2418"
      />
      <path
        d="M41 58C35 48 43 37 55 39C66 41 69 54 61 62C55 69 46 67 41 58Z"
        fill="#3a2418"
      />
      <path
        d="M178 32C172 21 181 10 194 13C205 16 208 29 200 37C193 44 183 42 178 32Z"
        fill="#3a2418"
      />
      <path
        d="M176 136C169 126 177 113 190 115C203 117 207 132 197 141C190 148 181 145 176 136Z"
        fill="#3a2418"
      />
      <path
        d="M23 124C18 116 24 107 34 108C44 109 48 120 41 127C35 133 27 131 23 124Z"
        fill="#3a2418"
      />
      <circle cx="121" cy="22" r="9" fill="#3a2418" />
      <circle cx="77" cy="155" r="7" fill="#3a2418" />
      <circle cx="153" cy="158" r="5" fill="#3a2418" />
    </svg>
  )
}

/* Hand-drawn arrow doodle */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 80"
      fill="none"
      className={cn('text-primary', className)}
      aria-hidden="true"
    >
      <path
        d="M5 10C40 5 95 18 108 55"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M108 55L88 48M108 55L98 73"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
