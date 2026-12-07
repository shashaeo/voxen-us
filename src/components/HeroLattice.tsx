export function HeroLattice() {
  return (
    <svg className="hero-lattice" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="latStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#007B5C" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#1FA97A" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E85D04" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {Array.from({ length: 9 }, (_, i) => {
        const y = 140 + i * 78
        return (
          <path
            key={`h-${i}`}
            fill="none"
            stroke="url(#latStroke)"
            strokeWidth="1.1"
            d={`M-20 ${y} Q 240 ${y - 40 + (i % 3) * 18}, 480 ${y + 10} T 980 ${y - 8} T 1460 ${y + 16}`}
          >
            <animate
              attributeName="d"
              dur={`${10 + i * 0.7}s`}
              repeatCount="indefinite"
              values={`
                M-20 ${y} Q 240 ${y - 40 + (i % 3) * 18}, 480 ${y + 10} T 980 ${y - 8} T 1460 ${y + 16};
                M-20 ${y + 12} Q 260 ${y + 28}, 500 ${y - 18} T 1000 ${y + 22} T 1460 ${y - 6};
                M-20 ${y} Q 240 ${y - 40 + (i % 3) * 18}, 480 ${y + 10} T 980 ${y - 8} T 1460 ${y + 16}
              `}
            />
          </path>
        )
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 80 + i * 110
        return (
          <line
            key={`v-${i}`}
            x1={x}
            y1="0"
            x2={x + (i % 2 === 0 ? 30 : -20)}
            y2="900"
            stroke="#007B5C"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        )
      })}
    </svg>
  )
}
