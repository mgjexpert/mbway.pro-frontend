export function LivingGrid() {
  return (
    <div className="living-grid" aria-hidden="true">
      <div className="grid-plane" />
      <svg
        className="flow-lines"
        viewBox="0 0 1600 650"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="flow" x1="0" x2="1">
            <stop stopColor="#52d8bd" stopOpacity="0" />
            <stop offset=".5" stopColor="#8ae9d4" />
            <stop offset="1" stopColor="white" stopOpacity=".2" />
          </linearGradient>
        </defs>
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={`M-100 ${440 + i * 13} C400 ${650 - i * 14}, 850 ${220 + i * 23}, 1700 ${330 + i * 22}`}
            stroke="url(#flow)"
            strokeWidth={i === 3 ? 2 : 0.7}
            fill="none"
          />
        ))}
      </svg>
      <div className="grid-stars">
        {Array.from({ length: 22 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 29 + 3) % 100}%`,
              top: `${(i * 17 + 10) % 95}%`,
              animationDelay: `${i % 6}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
