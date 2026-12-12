"use client";

import { useState } from "react";
import { Brand } from "./brand";
import { Icon } from "./ui/icon";

function FestiveArtwork() {
  return (
    <svg
      className="festive-artwork"
      viewBox="0 0 680 800"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="festive-ribbon"
          x1="190"
          y1="100"
          x2="510"
          y2="680"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f4e4aa" />
          <stop offset=".24" stopColor="#a1f2d5" />
          <stop offset=".55" stopColor="#20b78f" />
          <stop offset=".8" stopColor="#d7fff0" />
          <stop offset="1" stopColor="#d0b46a" />
        </linearGradient>
        <radialGradient id="festive-halo">
          <stop stopColor="#45d6a0" stopOpacity=".3" />
          <stop offset="1" stopColor="#45d6a0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="festive-gold">
          <stop stopColor="#fff9d7" />
          <stop offset=".25" stopColor="#e9cd80" />
          <stop offset=".65" stopColor="#b8862f" />
          <stop offset="1" stopColor="#684a22" />
        </radialGradient>
        <radialGradient id="festive-emerald" cx=".32" cy=".2" r=".9">
          <stop stopColor="#a2edd4" />
          <stop offset=".18" stopColor="#2fb38b" />
          <stop offset=".55" stopColor="#027553" />
          <stop offset="1" stopColor="#003c30" />
        </radialGradient>
        <linearGradient id="festive-present" x1="0" x2="1" y2="1">
          <stop stopColor="#35b493" />
          <stop offset=".5" stopColor="#057656" />
          <stop offset="1" stopColor="#003e32" />
        </linearGradient>
        <linearGradient id="festive-snow" x1="0" x2="0" y2="1">
          <stop stopColor="#b0e4ce" stopOpacity=".45" />
          <stop offset="1" stopColor="#062e27" stopOpacity="0" />
        </linearGradient>
        <filter
          id="festive-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter
          id="festive-soft-glow"
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>
      <ellipse cx="367" cy="444" rx="265" ry="310" fill="url(#festive-halo)" />
      <g className="festive-orbits" stroke="#70bd9d" strokeOpacity=".18">
        <ellipse
          cx="400"
          cy="510"
          rx="290"
          ry="190"
          transform="rotate(-30 400 510)"
        />
        <ellipse
          cx="400"
          cy="510"
          rx="330"
          ry="220"
          transform="rotate(-30 400 510)"
        />
        <ellipse
          cx="400"
          cy="510"
          rx="370"
          ry="250"
          transform="rotate(-30 400 510)"
        />
      </g>
      <path
        d="M54 692Q250 622 371 654T654 675V800H54Z"
        fill="url(#festive-snow)"
      />
      <path d="M100 710Q350 656 610 710" stroke="#8ee7c5" strokeOpacity=".2" />
      <g className="festive-tree">
        <path
          d="M347 172C328 224 411 229 382 270S259 317 301 356 479 390 441 440 167 484 219 535 523 570 501 611 206 653 140 646"
          stroke="#73f3bb"
          strokeWidth="16"
          opacity=".55"
          filter="url(#festive-glow)"
        />
        <path
          d="M347 172C328 224 411 229 382 270S259 317 301 356 479 390 441 440 167 484 219 535 523 570 501 611 206 653 140 646"
          stroke="url(#festive-ribbon)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M347 190 152 637Q344 694 522 637Z" fill="url(#festive-halo)" />
        {Array.from({ length: 95 }, (_, i) => {
          const t = ((i * 37) % 97) / 97;
          const y = 225 + t * 412;
          const spread = 20 + t * 155;
          const x = 347 + Math.sin(i * 2.399) * spread;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 7 === 0 ? 2.2 : 1}
              fill={i % 4 === 0 ? "#f2d48a" : "#b8f5d5"}
              opacity={0.25 + (i % 5) * 0.15}
              className={i % 7 === 0 ? "tree-twinkle" : undefined}
              style={{ animationDelay: `${i % 6}s` }}
            />
          );
        })}
      </g>
      <g className="festive-star">
        <circle
          cx="347"
          cy="171"
          r="28"
          fill="#f8d98d"
          opacity=".55"
          filter="url(#festive-soft-glow)"
        />
        <path d="m347 137 7 26 25 8-25 7-7 27-7-27-25-7 25-8Z" fill="#f9e6af" />
        <path d="m347 151 3 17 15 3-15 3-3 17-3-17-15-3 15-3Z" fill="#fffdf1" />
      </g>
      <g className="festive-ornament ornament-one">
        <path d="M511 0v121" stroke="#c4a762" strokeWidth="1.5" />
        <rect x="501" y="121" width="20" height="12" rx="3" fill="#c7ab65" />
        <circle cx="511" cy="167" r="39" fill="url(#festive-emerald)" />
        <ellipse
          cx="500"
          cy="149"
          rx="11"
          ry="6"
          fill="#fff"
          opacity=".35"
          transform="rotate(-30 500 149)"
        />
        <path
          d="M511 147v39m-19-19h38m-32-13 26 26m0-26-26 26"
          stroke="#e7f6e4"
          strokeOpacity=".7"
        />
        <circle cx="511" cy="167" r="30" stroke="#a4dcc2" strokeOpacity=".2" />
      </g>
      <g className="festive-ornament ornament-two">
        <path d="M601 0v66" stroke="#c4a762" strokeWidth="1.5" />
        <rect x="593" y="66" width="16" height="10" rx="3" fill="#c7ab65" />
        <circle cx="601" cy="101" r="29" fill="url(#festive-gold)" />
        <ellipse cx="592" cy="90" rx="8" ry="5" fill="#fff" opacity=".45" />
      </g>
      <g className="festive-gifts">
        <ellipse
          cx="395"
          cy="720"
          rx="140"
          ry="18"
          fill="#000"
          opacity=".15"
          filter="url(#festive-glow)"
        />
        <path
          d="m268 620 114-14 43 25v99l-114 17-43-27Z"
          fill="url(#festive-present)"
        />
        <path d="m382 606 43 25-114 16-43-27 114-14Z" fill="#48b695" />
        <path d="m311 647 114-16v99l-114 17Z" fill="#005e49" />
        <path d="m343 643 19-3v99l-19 3Z" fill="#dbbd6d" />
        <path d="m296 616 19-3 47 27-19 3Z" fill="#f0d99a" />
        <path
          d="M347 628c-76-55-59-80-29-52 12 11 25 42 29 52Zm0 0c6-77 64-79 49-46-7 17-33 34-49 46Z"
          fill="#d4af55"
          stroke="#f2dc99"
          strokeWidth="2"
        />
        <path d="m433 667 70-8 24 16v66l-70 9-24-17Z" fill="#c5af75" />
        <path d="m457 683 70-8v66l-70 9Z" fill="#ddca98" />
        <path d="m477 681 12-1v66l-12 2Z" fill="#00775b" />
        <path d="m449 665 12-1 28 16-12 1Z" fill="#159c76" />
        <path
          d="M482 670c-42-36-43-53-22-38 11 8 17 28 22 38Zm0 0c7-45 43-52 34-29-4 10-21 22-34 29Z"
          fill="#119b77"
          stroke="#53c5a0"
        />
      </g>
    </svg>
  );
}

export function AuthAtmosphere({ mode }: { mode: "login" | "register" }) {
  const [paused, setPaused] = useState(false);
  return (
    <aside className={`auth-atmosphere${paused ? " is-paused" : ""}`}>
      <div className="auth-aurora" aria-hidden="true" />
      <div className="auth-snowfield" aria-hidden="true">
        {Array.from({ length: 25 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 43 + 7) % 100}%`,
              top: `${(i * 29 + 3) % 100}%`,
              width: i % 3 === 0 ? 3 : 2,
              height: i % 3 === 0 ? 3 : 2,
              animationDelay: `-${i % 12}s`,
              animationDuration: `${12 + (i % 9)}s`,
            }}
          />
        ))}
      </div>
      <div className="auth-scene-top">
        <Brand />
        <button
          type="button"
          className="auth-motion-toggle"
          onClick={() => setPaused(!paused)}
          aria-pressed={paused}
          aria-label={
            paused
              ? "Retomar animação decorativa"
              : "Pausar animação decorativa"
          }
        >
          {paused ? (
            <Icon name="play" size={13} />
          ) : (
            <span aria-hidden="true">Ⅱ</span>
          )}
          <span>{paused ? "Retomar" : "Pausar"}</span>
        </button>
      </div>
      <div className="auth-season-tag">
        <span aria-hidden="true">✦</span> EDIÇÃO FESTIVA{" "}
        <span className="season-tag-line" /> NATAL & ANO NOVO
      </div>
      <div className="auth-editorial-copy">
        <h1>
          {mode === "login" ? (
            <>
              Novos ciclos.
              <br />A mesma confiança.
              <br />
              <em>Mais possibilidades.</em>
            </>
          ) : (
            <>
              O próximo capítulo
              <br />
              do teu negócio
              <br />
              <em>começa aqui.</em>
            </>
          )}
        </h1>
        <p>
          {mode === "login"
            ? "Neste final de ano, abre espaço para o que vem a seguir. Acede às tuas licenças e acompanha a tua conta, num só lugar."
            : "Dá o primeiro passo com clareza. Cria a tua conta e descobre a experiência DEMO antes de escolher a tua licença."}
        </p>
        <div className="auth-benefit-list">
          <span>
            <Icon name="check" size={14} />{" "}
            {mode === "login"
              ? "A tua conta, num só espaço"
              : "Explora antes de decidir"}
          </span>
          <span>
            <Icon name="check" size={14} /> Licenças e onboarding
          </span>
        </div>
      </div>
      <FestiveArtwork />
      <div className="auth-scene-footer">
        <div className="auth-footer-glyph">
          <Icon name="sparkle" size={22} />
        </div>
        <div>
          <strong>Um novo ano. Um novo horizonte.</strong>
          <span>MBWAY.PRO · Acompanha cada etapa do teu negócio.</span>
        </div>
        <span className="auth-footer-year" aria-hidden="true">
          2027
        </span>
      </div>
    </aside>
  );
}
