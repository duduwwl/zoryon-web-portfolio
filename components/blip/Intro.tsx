/** Abertura: o Z da Zoryon Web se desenha, enche com o degradê da marca, o nome se forma e a cortina sobe.
 *  Só CSS: aparece antes de qualquer JS e some sozinha em ~3 s (pointer-events: none desde o início). */
export default function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__marca">
        <svg className="intro__z" viewBox="0 0 120 100">
          <defs>
            <linearGradient id="intro-grad" x1="10" y1="10" x2="110" y2="90" gradientUnits="userSpaceOnUse">
              <stop stopColor="#23d9ff" />
              <stop offset="0.45" stopColor="#1268ff" />
              <stop offset="0.75" stopColor="#7a2cff" />
              <stop offset="1" stopColor="#d629ff" />
            </linearGradient>
          </defs>
          <path
            className="intro__traco"
            pathLength={1}
            d="M30 12 H108 L52 70 H112 L98 88 H12 L68 30 H16 Z"
          />
        </svg>
        <p className="intro__nome">
          {'ZORYON'.split('').map((l, i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties}>
              {l}
            </span>
          ))}
          {'WEB'.split('').map((l, i) => (
            <span key={`w${i}`} className="intro__web" style={{ '--i': i + 6 } as React.CSSProperties}>
              {l}
            </span>
          ))}
        </p>
        <span className="intro__linha" />
      </div>
    </div>
  );
}
