export function SeasonalDecor() {
  return (
    <div className="seasonal-decor" aria-hidden="true">
      <svg className="pine pine-left" viewBox="0 0 200 240">
        <g stroke="#285c48" strokeWidth="3">
          {Array.from({ length: 14 }, (_, i) => (
            <g
              key={i}
              transform={`translate(${25 + i * 7} ${220 - i * 12}) rotate(${-60 + i * 5})`}
            >
              <path d="M0 0h85" />
              {Array.from({ length: 9 }, (_, j) => (
                <path
                  key={j}
                  d={`M${j * 9} 0l20 -19m-20 19 20 15`}
                  strokeWidth="1.5"
                />
              ))}
            </g>
          ))}
        </g>
        <g fill="#caad56">
          <circle cx="40" cy="150" r="9" />
          <circle cx="90" cy="100" r="6" />
          <circle cx="70" cy="200" r="13" />
        </g>
      </svg>
      <div className="season-gift">
        <i />
        <b />
      </div>
      <svg className="season-ribbon" viewBox="0 0 160 120">
        <defs>
          <linearGradient id="ribbon" x2="1" y2="1">
            <stop stopColor="#20ab8a" />
            <stop offset=".5" stopColor="#004a3d" />
            <stop offset="1" stopColor="#0b7c65" />
          </linearGradient>
        </defs>
        <path
          d="M82 54C25-30 0 27 30 49c19 15 46 9 52 5ZM83 54C103-17 174 9 144 44c-16 19-47 17-61 10Z"
          fill="url(#ribbon)"
          stroke="#c6f1d8"
          strokeWidth="1"
        />
        <path
          d="m78 50-36 61 35-11 6 15 10-64 36 54-2-35-35-25"
          fill="url(#ribbon)"
        />
        <ellipse cx="84" cy="53" rx="12" ry="15" fill="#00614c" />
      </svg>
      <span className="snow snow-one">❄</span>
      <span className="snow snow-two">✧</span>
      <span className="snow snow-three">✧</span>
    </div>
  );
}
