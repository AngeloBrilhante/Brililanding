/**
 * Ilustração de hero "veterinária premium" — 100% SVG, sem imagem externa.
 *
 * Composição limpa com muito respiro: estetoscópio (foco), coleira com fivela
 * de latão, frasco de medicamento, cruz veterinária sobre placa de vidro e
 * patinhas geométricas de fundo. Fundo em degradê (laranja ou roxo, via `tone`)
 * com luz suave, glassmorphism e granulação fina (estética Stripe/Framer/Linear).
 *
 * Sem animais, sem pessoas, sem texto, sem ícones, sem logo.
 *
 * O volume "3D" vem de camadas: sombra de contato desfocada → corpo com
 * gradiente → face iluminada → especular. Para trocar a paleta, mexa apenas
 * nos <linearGradient>/<radialGradient> do <defs>.
 *
 * A flutuação usa CSS animation (portanto o bloco global de
 * `prefers-reduced-motion` em app/globals.css já a desliga).
 */
/** Paletas de fundo. Os objetos (cromo/latão/vidro) não mudam — só o ambiente. */
const TONES = {
  orange: {
    bg: ["#FFAE5C", "#F87316", "#CF4C06"],
    bloom: "#FFE9CC",
    bloom2: "#FFC178",
    shade: "#7A2C00",
  },
  purple: {
    bg: ["#A78BFA", "#7C3AED", "#4C1D95"],
    bloom: "#EFE7FF",
    bloom2: "#C4B5FD",
    shade: "#2E1065",
  },
} as const;

export default function VetHeroArt({
  className,
  tone = "orange",
}: {
  className?: string;
  tone?: keyof typeof TONES;
}) {
  const p = TONES[tone];

  return (
    <svg
      viewBox="0 0 640 640"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="presentation"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>{`
        .vha-a { animation: vha-fa 7s ease-in-out infinite; }
        .vha-b { animation: vha-fb 8.5s ease-in-out infinite; }
        .vha-c { animation: vha-fc 6.5s ease-in-out infinite; }
        .vha-d { animation: vha-fa 9.5s ease-in-out infinite reverse; }
        @keyframes vha-fa { 50% { transform: translateY(-10px); } }
        @keyframes vha-fb { 50% { transform: translate(-6px, -14px); } }
        @keyframes vha-fc { 50% { transform: translate(5px, -8px); } }
      `}</style>

      <defs>
        {/* — fundo quente — */}
        <linearGradient id="vha-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bg[0]} />
          <stop offset="45%" stopColor={p.bg[1]} />
          <stop offset="100%" stopColor={p.bg[2]} />
        </linearGradient>
        <radialGradient id="vha-bloom">
          <stop offset="0%" stopColor={p.bloom} stopOpacity="0.95" />
          <stop offset="100%" stopColor={p.bloom} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vha-bloom2">
          <stop offset="0%" stopColor={p.bloom2} stopOpacity="0.7" />
          <stop offset="100%" stopColor={p.bloom2} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vha-vignette">
          <stop offset="52%" stopColor={p.shade} stopOpacity="0" />
          <stop offset="100%" stopColor={p.shade} stopOpacity="0.28" />
        </radialGradient>

        {/* — vidro (glassmorphism) — */}
        <linearGradient id="vha-glass" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="vha-glassEdge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>

        {/* — metais — */}
        <linearGradient id="vha-chrome" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#DFE6EE" />
          <stop offset="52%" stopColor="#98A5B4" />
          <stop offset="72%" stopColor="#F0F4F8" />
          <stop offset="100%" stopColor="#7C8896" />
        </linearGradient>
        <radialGradient id="vha-diaphragm" cx="0.34" cy="0.28" r="0.85">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#EDF1F6" />
          <stop offset="100%" stopColor="#C2CBD6" />
        </radialGradient>
        <linearGradient id="vha-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFEAB8" />
          <stop offset="40%" stopColor="#E8B255" />
          <stop offset="100%" stopColor="#A2701F" />
        </linearGradient>

        {/* — tubo do estetoscópio — */}
        <linearGradient id="vha-tube" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#5A657B" />
          <stop offset="45%" stopColor="#394356" />
          <stop offset="100%" stopColor="#222A38" />
        </linearGradient>
        <linearGradient id="vha-tubeHi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.04" />
        </linearGradient>

        {/* — coleira (couro claro) — */}
        <linearGradient id="vha-leather" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#FFFBF5" />
          <stop offset="45%" stopColor="#F6E2CC" />
          <stop offset="100%" stopColor="#CFA987" />
        </linearGradient>

        {/* — frasco — */}
        <linearGradient id="vha-liquid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFCE84" />
          <stop offset="100%" stopColor="#E97C11" />
        </linearGradient>
        <linearGradient id="vha-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F4F7FA" />
          <stop offset="35%" stopColor="#CBD4DE" />
          <stop offset="70%" stopColor="#EFF3F7" />
          <stop offset="100%" stopColor="#9BA7B5" />
        </linearGradient>

        {/* — cruz veterinária (porcelana) — */}
        <linearGradient id="vha-porcelain" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FFEEDF" />
          <stop offset="100%" stopColor="#F4CFB2" />
        </linearGradient>

        {/* — sombras e granulação — */}
        <filter id="vha-shadow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="vha-shadowSm" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="vha-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="vha-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>

        {/* patinha geométrica: 1 coxim + 4 dedos */}
        <g id="vha-paw">
          <ellipse cx="0" cy="18" rx="30" ry="25" />
          <ellipse cx="-28" cy="-10" rx="11" ry="14" transform="rotate(-22 -28 -10)" />
          <ellipse cx="-10" cy="-27" rx="10.5" ry="13.5" transform="rotate(-8 -10 -27)" />
          <ellipse cx="10" cy="-27" rx="10.5" ry="13.5" transform="rotate(8 10 -27)" />
          <ellipse cx="28" cy="-10" rx="11" ry="14" transform="rotate(22 28 -10)" />
        </g>
      </defs>

      {/* ---------- FUNDO ---------- */}
      <rect width="640" height="640" fill="url(#vha-bg)" />
      <circle cx="188" cy="116" r="330" fill="url(#vha-bloom)" opacity="0.72" />
      <circle cx="548" cy="574" r="250" fill="url(#vha-bloom2)" opacity="0.85" />

      {/* patinhas de fundo — detalhe geométrico sutil */}
      <g fill="#FFFFFF">
        <use href="#vha-paw" transform="translate(102 104) rotate(-18) scale(1.15)" opacity="0.11" />
        <use href="#vha-paw" transform="translate(566 560) rotate(14) scale(0.85)" opacity="0.09" />
        <use href="#vha-paw" transform="translate(576 336) rotate(-6) scale(0.42)" opacity="0.13" />
      </g>

      {/* Objetos levemente reduzidos: mais respiro nas bordas do quadro. */}
      <g transform="translate(320 320) scale(0.93) translate(-320 -320)">

      {/* ---------- DISCO DE VIDRO (atrás do estetoscópio) ---------- */}
      <g className="vha-d">
        <circle cx="304" cy="436" r="104" fill="url(#vha-glass)" />
        <circle
          cx="304"
          cy="436"
          r="104"
          fill="none"
          stroke="url(#vha-glassEdge)"
          strokeWidth="1.5"
        />
      </g>

      {/* ---------- ESTETOSCÓPIO ---------- */}
      <g className="vha-a">
        {/* sombra de contato */}
        <ellipse cx="314" cy="520" rx="86" ry="20" fill={p.shade} opacity="0.4" filter="url(#vha-shadow)" />

        {/* tubos: base escura → corpo → especular */}
        <g fill="none" strokeLinecap="round">
          <g stroke="#1A2130" strokeWidth="27" opacity="0.35">
            <path d="M290 372 C 282 316 244 288 236 240" />
            <path d="M236 240 C 226 196 196 176 168 152" />
            <path d="M236 240 C 250 196 268 172 292 148" />
          </g>
          <g stroke="url(#vha-tube)" strokeWidth="22">
            <path d="M290 372 C 282 316 244 288 236 240" />
            <path d="M236 240 C 226 196 196 176 168 152" />
            <path d="M236 240 C 250 196 268 172 292 148" />
          </g>
          <g stroke="url(#vha-tubeHi)" strokeWidth="6" transform="translate(-4 -3)">
            <path d="M288 366 C 280 314 242 286 234 244" />
            <path d="M234 244 C 226 200 196 180 170 156" />
            <path d="M234 244 C 248 200 266 176 290 152" />
          </g>
        </g>

        {/* luva da bifurcação */}
        <g transform="rotate(-6 236 244)">
          <rect x="216" y="226" width="40" height="38" rx="14" fill="url(#vha-chrome)" />
          <rect x="222" y="232" width="10" height="26" rx="5" fill="#FFFFFF" opacity="0.5" />
        </g>

        {/* olivas */}
        <g fill="url(#vha-chrome)">
          <ellipse cx="166" cy="146" rx="17" ry="13" transform="rotate(-38 166 146)" />
          <ellipse cx="294" cy="142" rx="17" ry="13" transform="rotate(34 294 142)" />
        </g>

        {/* haste até o auscultador */}
        <rect x="279" y="352" width="24" height="42" rx="11" fill="url(#vha-chrome)" transform="rotate(6 291 373)" />

        {/* auscultador (disco) */}
        <g transform="rotate(-12 296 436)">
          <ellipse cx="296" cy="440" rx="74" ry="66" fill="#6C7684" opacity="0.55" />
          <ellipse cx="296" cy="436" rx="74" ry="66" fill="url(#vha-chrome)" />
          <ellipse cx="296" cy="436" rx="60" ry="53" fill="#8B96A5" />
          <ellipse cx="296" cy="435" rx="53" ry="46" fill="url(#vha-diaphragm)" />
          {/* especular */}
          <path
            d="M258 408 C 268 392 300 386 322 398"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.75"
            filter="url(#vha-soft)"
          />
          {/* sombra interna na borda inferior do disco */}
          <path
            d="M244 462 C 262 492 330 492 348 462"
            fill="none"
            stroke="#5C6674"
            strokeWidth="7"
            strokeLinecap="round"
            opacity="0.35"
            filter="url(#vha-soft)"
          />
        </g>
      </g>

      {/* ---------- COLEIRA ---------- */}
      <g className="vha-b">
        <ellipse cx="482" cy="306" rx="72" ry="16" fill={p.shade} opacity="0.3" filter="url(#vha-shadow)" />
        <g transform="rotate(-16 470 214)" fill="none" strokeLinecap="round">
          <ellipse cx="470" cy="218" rx="82" ry="70" stroke="#9A6A3F" strokeWidth="22" opacity="0.45" />
          <ellipse cx="470" cy="214" rx="82" ry="70" stroke="url(#vha-leather)" strokeWidth="20" />
          <path
            d="M400 182 C 412 154 444 140 476 144"
            stroke="#FFFFFF"
            strokeWidth="5"
            opacity="0.6"
            filter="url(#vha-soft)"
          />
        </g>
        {/* fivela */}
        <g transform="rotate(-16 470 214)">
          <rect x="446" y="132" width="48" height="30" rx="11" fill="url(#vha-brass)" />
          <rect x="454" y="140" width="32" height="14" rx="7" fill="#8C5F17" opacity="0.55" />
        </g>
        {/* elo + plaquinha (sem gravação) */}
        <g className="vha-c">
          <path
            d="M486 276 v12"
            stroke="url(#vha-brass)"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="486" cy="304" r="19" fill="url(#vha-brass)" />
          <circle cx="486" cy="304" r="19" fill="none" stroke="#8C5F17" strokeWidth="1.5" opacity="0.4" />
          <circle cx="481" cy="298" r="7" fill="#FFFFFF" opacity="0.45" />
        </g>
      </g>

      {/* ---------- FRASCO DE MEDICAMENTO ---------- */}
      <g className="vha-c">
        <ellipse cx="484" cy="508" rx="52" ry="14" fill={p.shade} opacity="0.38" filter="url(#vha-shadowSm)" />
        {/* tampa */}
        <rect x="448" y="352" width="52" height="30" rx="10" fill="url(#vha-cap)" />
        <g stroke="#7E8A97" strokeWidth="1.5" opacity="0.35">
          <line x1="459" y1="358" x2="459" y2="376" />
          <line x1="468" y1="358" x2="468" y2="376" />
          <line x1="477" y1="358" x2="477" y2="376" />
          <line x1="486" y1="358" x2="486" y2="376" />
        </g>
        {/* gargalo */}
        <rect x="458" y="378" width="32" height="22" fill="#FFFFFF" opacity="0.35" />
        {/* corpo de vidro */}
        <rect x="436" y="394" width="76" height="104" rx="20" fill="url(#vha-glass)" />
        {/* líquido */}
        <path
          d="M436 432 h76 v46 a20 20 0 0 1 -20 20 h-36 a20 20 0 0 1 -20 -20 z"
          fill="url(#vha-liquid)"
          opacity="0.92"
        />
        <ellipse cx="474" cy="432" rx="38" ry="7" fill="#FFD9A1" opacity="0.75" />
        {/* borda + especular do vidro */}
        <rect
          x="436"
          y="394"
          width="76"
          height="104"
          rx="20"
          fill="none"
          stroke="url(#vha-glassEdge)"
          strokeWidth="1.5"
        />
        <rect x="447" y="408" width="10" height="74" rx="5" fill="#FFFFFF" opacity="0.5" />
        <rect x="497" y="420" width="5" height="52" rx="2.5" fill="#FFFFFF" opacity="0.28" />
      </g>

      {/* ---------- CRUZ VETERINÁRIA SOBRE VIDRO ---------- */}
      <g className="vha-b">
        <g transform="translate(-14 10)">
        <ellipse cx="150" cy="558" rx="66" ry="16" fill={p.shade} opacity="0.28" filter="url(#vha-shadow)" />
        <g transform="rotate(8 136 486)">
          <rect x="76" y="426" width="120" height="120" rx="36" fill="url(#vha-glass)" />
          <rect
            x="76"
            y="426"
            width="120"
            height="120"
            rx="36"
            fill="none"
            stroke="url(#vha-glassEdge)"
            strokeWidth="1.5"
          />
        </g>
        <g transform="rotate(-8 136 486)">
          {/* sombra projetada (luz vem do alto à esquerda) */}
          <g opacity="0.34" filter="url(#vha-shadowSm)" fill={p.shade}>
            <rect x="100" y="484" width="92" height="32" rx="13" />
            <rect x="130" y="454" width="32" height="92" rx="13" />
          </g>
          {/* espessura (face lateral) */}
          <g fill="#E0A87F">
            <rect x="95" y="477" width="92" height="32" rx="13" />
            <rect x="125" y="447" width="32" height="92" rx="13" />
          </g>
          {/* face superior iluminada */}
          <g fill="url(#vha-porcelain)">
            <rect x="90" y="472" width="92" height="32" rx="13" />
            <rect x="120" y="442" width="32" height="92" rx="13" />
          </g>
          <g fill="#FFFFFF" opacity="0.7">
            <rect x="126" y="448" width="9" height="26" rx="4.5" />
            <rect x="96" y="478" width="26" height="9" rx="4.5" />
          </g>
        </g>
        </g>
      </g>

      </g>

      {/* ---------- ACABAMENTO: vinheta + granulação ---------- */}
      <rect width="640" height="640" fill="url(#vha-vignette)" />
      <rect
        width="640"
        height="640"
        filter="url(#vha-grain)"
        opacity="0.11"
        style={{ mixBlendMode: "overlay" }}
      />
    </svg>
  );
}
