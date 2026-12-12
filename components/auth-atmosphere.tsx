"use client";
import { useId, useState } from "react";
import { Brand, BrandMark } from "./brand";
import { Icon } from "./ui/icon";
import type { SeasonConfig } from "@/lib/season";

export function TechLandscape({ register = false }: { register?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <div
      className={`tech-landscape ${register ? "landscape-register" : ""}`}
      aria-hidden="true"
    >
      <svg className="digital-globe" viewBox="0 0 800 900" fill="none">
        <defs>
          <radialGradient id={`${id}-sphere`} cx=".3" cy=".2" r=".8">
            <stop stopColor="#087a7c" />
            <stop offset=".4" stopColor="#063c4a" />
            <stop offset="1" stopColor="#00151f" />
          </radialGradient>
          <linearGradient id={`${id}-rim`} x1=".2" y1="0" x2=".8" y2="1">
            <stop stopColor="#d4fff0" />
            <stop offset=".3" stopColor="#38e7c8" />
            <stop offset="1" stopColor="#14716f" stopOpacity="0" />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <circle cx="510" cy="385" r="310" />
          </clipPath>
          <filter id={`${id}-glow`}>
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <circle
          cx="510"
          cy="385"
          r="314"
          stroke="#35ebd0"
          strokeWidth="6"
          opacity=".3"
          filter={`url(#${id}-glow)`}
        />
        <circle
          cx="510"
          cy="385"
          r="310"
          fill={`url(#${id}-sphere)`}
          stroke={`url(#${id}-rim)`}
          strokeWidth="2"
        />
        <g
          clipPath={`url(#${id}-clip)`}
          className="globe-lattice"
          stroke="#31bfc1"
          strokeOpacity=".24"
          strokeWidth=".8"
        >
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              cx="510"
              cy="385"
              rx={24 + i * 24}
              ry="310"
              transform="rotate(-24 510 385)"
            />
          ))}
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              cx="510"
              cy={100 + i * 48}
              rx="310"
              ry={24 + Math.sin(i) * 12}
              transform="rotate(-24 510 385)"
            />
          ))}
        </g>
        <g clipPath={`url(#${id}-clip)`} fill="#55decb" opacity=".55">
          {Array.from({ length: 600 }, (_, i) => {
            const a = i * 2.39996,
              z = 1 - (2 * (i + 0.5)) / 600,
              r = Math.sqrt(1 - z * z);
            const x = r * Math.cos(a),
              y = r * Math.sin(a);
            return x > -0.15 &&
              Math.sin(x * 14 + z * 5) + Math.cos(y * 13) > -0.3 ? (
              <circle
                key={i}
                cx={510 + x * 295}
                cy={385 + z * 295}
                r={1.1 + (i % 3) * 0.5}
              />
            ) : null;
          })}
        </g>
        <path
          className="orbital-flow"
          d="M115 657C157 438 348 169 666 120S939 400 703 578 237 806 115 657Z"
          stroke="#55e2d1"
          strokeWidth="1"
          strokeDasharray="3 8"
          opacity=".45"
        />
        <g className="mesh-wave" stroke="#19b3a6" strokeOpacity=".32">
          {Array.from({ length: 22 }, (_, i) => (
            <path
              key={i}
              d={`M-60 ${740 + i * 8}Q150 ${580 + i * 11} 345 ${740 + i * 3}T900 ${600 + i * 12}`}
            />
          ))}
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              d={`M${-90 + i * 37} 900Q${130 + i * 17} 675 ${180 + i * 22} 680`}
            />
          ))}
        </g>
        <path
          className="light-current"
          d="M-80 820C170 620 330 910 780 665"
          stroke="#54f4db"
          strokeWidth="3"
          filter={`url(#${id}-glow)`}
        />
        <path
          d="M-80 820C170 620 330 910 780 665"
          stroke="#8cffe5"
          strokeWidth="1.4"
          opacity=".65"
        />
      </svg>
      <div className="glass-emblem">
        <BrandMark />
        <span>MBWAY.PRO</span>
        <i />
      </div>
      {register && (
        <div className="activation-steps">
          <i />
          <i />
          <i />
          <div>
            <Icon name="shield" size={48} />
          </div>
        </div>
      )}
    </div>
  );
}
export function AuthAtmosphere({
  mode,
  season,
}: {
  mode: "login" | "register";
  season: SeasonConfig;
}) {
  const [paused, setPaused] = useState(false);
  const register = mode === "register";
  return (
    <aside
      className={`auth-atmosphere premium-atmosphere ${paused ? "is-paused" : ""}`}
      data-season={season.theme}
      data-intensity={season.intensity}
    >
      <TechLandscape register={register} />
      <div className="auth-scene-top">
        <Brand />
        <button
          type="button"
          className="auth-motion-toggle"
          aria-pressed={paused}
          aria-label={
            paused
              ? "Retomar animação decorativa"
              : "Pausar animação decorativa"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Retomar" : "Pausar"}
          <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
        </button>
      </div>
      <div className="auth-editorial-copy">
        <span className="auth-tag">
          {register ? "O próximo passo começa aqui" : "Acede à tua conta"}
        </span>
        <h1>
          {register ? (
            <>
              Cria a tua conta
              <br />e prepara a tua
              <br />
              <em>próxima etapa.</em>
            </>
          ) : (
            <>
              Continua a gerir
              <br />a tua operação
              <br />
              <em>com confiança.</em>
            </>
          )}
        </h1>
        <p>
          {register
            ? "Um registo simples, com acompanhamento desde o primeiro passo."
            : "Licenças, onboarding e acompanhamento. O teu negócio, num só lugar."}
        </p>
        <ul className="auth-value-list">
          {(register
            ? [
                ["shield", "Ativação guiada, etapa a etapa"],
                ["layers", "Acesso à experiência DEMO"],
                ["support", "Orientação quando precisas"],
              ]
            : [
                ["lock", "O teu espaço reservado"],
                ["layers", "Gestão das tuas licenças"],
                ["support", "Acompanhamento dedicado"],
              ]
          ).map(([icon, label]) => (
            <li key={label}>
              <span>
                <Icon name={icon} size={19} />
              </span>
              {label}
            </li>
          ))}
        </ul>
      </div>
      <footer className="auth-scene-footer">
        <span>MBWAY.PRO</span>
        <span>Ligamos o presente ao que vem a seguir.</span>
      </footer>
      {(season.theme === "christmas" || season.theme === "new-year") && (
        <div className="seasonal-horizon" aria-hidden="true">
          <span />
          <i />
          <i />
        </div>
      )}
    </aside>
  );
}
