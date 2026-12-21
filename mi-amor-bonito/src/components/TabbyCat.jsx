export default function TabbyCat({
  collarColor = '#e8a8be',
  mirror = false,
  idSuffix = 'cat',
  className = '',
}) {
  const coatId = `tabbyCoat-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 120 108"
      className={className}
      style={{ transform: mirror ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={coatId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#cfd5dc" />
          <stop offset="55%" stopColor="#9aa3b0" />
          <stop offset="100%" stopColor="#6f7885" />
        </linearGradient>
      </defs>

      {/* Colita animada */}
      <g style={{ animation: 'tailWag 2.8s ease-in-out infinite', transformOrigin: '84px 80px' }}>
        <path d="M84 82 C106 78 110 52 96 42" fill="none" stroke="#8e97a5" strokeWidth="12" strokeLinecap="round" />
        <path d="M96 71 L104 68" stroke="#48505c" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M101 58 L108 56" stroke="#48505c" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M96 47 L103 45" stroke="#48505c" strokeWidth="3.4" strokeLinecap="round" />
      </g>

      {/* Cuerpo gordito */}
      <ellipse cx="56" cy="76" rx="31" ry="23" fill={`url(#${coatId})`} stroke="#48505c" strokeWidth="1.6" />
      <path d="M31 66 Q39 68 44 62" fill="none" stroke="#48505c" strokeWidth="3" strokeLinecap="round" />
      <path d="M29 77 Q37 79 43 74" fill="none" stroke="#48505c" strokeWidth="3" strokeLinecap="round" />
      <path d="M68 62 Q74 68 82 65" fill="none" stroke="#48505c" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 74 Q78 78 85 74" fill="none" stroke="#48505c" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="56" cy="78" rx="15" ry="16" fill="#eef2f6" />

      {/* Patitas */}
      <ellipse cx="42" cy="95" rx="9.5" ry="6" fill="#eef2f6" stroke="#5b6472" strokeWidth="1.3" />
      <ellipse cx="70" cy="95" rx="9.5" ry="6" fill="#eef2f6" stroke="#5b6472" strokeWidth="1.3" />
      <path d="M39 95 v3 M44 95 v3 M67 95 v3 M72 95 v3" stroke="#9aa3b0" strokeWidth="1.1" strokeLinecap="round" />

      {/* Collar con moñito y cascabel */}
      <path d="M32 58 Q56 68 80 58" fill="none" stroke={collarColor} strokeWidth="6.5" strokeLinecap="round" />
      <ellipse cx="49" cy="64" rx="5.5" ry="3.2" fill={collarColor} stroke="#48505c" strokeWidth="0.9" transform="rotate(-18 49 64)" />
      <ellipse cx="63" cy="64" rx="5.5" ry="3.2" fill={collarColor} stroke="#48505c" strokeWidth="0.9" transform="rotate(18 63 64)" />
      <circle cx="56" cy="65" r="5.2" fill="#f6c96e" stroke="#8a601b" strokeWidth="1.2" />
      <circle cx="56" cy="65.8" r="1.5" fill="#8a601b" />
      <line x1="54.2" y1="67" x2="57.8" y2="67" stroke="#8a601b" strokeWidth="1" strokeLinecap="round" />

      {/* Orejitas */}
      <path d="M27 38 Q28 11 49 26 Z" fill={`url(#${coatId})`} stroke="#48505c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M85 38 Q84 11 63 26 Z" fill={`url(#${coatId})`} stroke="#48505c" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M32 33 Q33 19 45 27 Z" fill="#f7b7c8" />
      <path d="M80 33 Q79 19 67 27 Z" fill="#f7b7c8" />

      {/* Cabecita kawaii */}
      <ellipse cx="56" cy="42" rx="30" ry="23" fill={`url(#${coatId})`} stroke="#48505c" strokeWidth="1.6" />
      <path d="M47 25 L50.5 33 L56 26.5 L61.5 33 L65 25" fill="none" stroke="#434a54" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 40 L37 41 M28 46 L37 46" stroke="#434a54" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M83 40 L75 41 M84 46 L75 46" stroke="#434a54" strokeWidth="2.1" strokeLinecap="round" />
      <ellipse cx="56" cy="50" rx="12" ry="8.2" fill="#eef2f6" />

      {/* Mejillas sonrojadas */}
      <ellipse cx="36.5" cy="49.5" rx="5.5" ry="3.3" fill="#f497b6" opacity="0.6" />
      <ellipse cx="75.5" cy="49.5" rx="5.5" ry="3.3" fill="#f497b6" opacity="0.6" />

      {/* Ojitos grandes con doble brillito */}
      <ellipse cx="44" cy="42.5" rx="5.6" ry="6.2" fill="#1e222e" />
      <ellipse cx="68" cy="42.5" rx="5.6" ry="6.2" fill="#1e222e" />
      <circle cx="46" cy="40" r="2.2" fill="#fffdf8" />
      <circle cx="70" cy="40" r="2.2" fill="#fffdf8" />
      <circle cx="42.5" cy="44.8" r="1.1" fill="#ffe6b5" />
      <circle cx="66.5" cy="44.8" r="1.1" fill="#ffe6b5" />
      <path d="M38.5 39 L36.5 37.5" stroke="#363c46" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M73.5 39 L75.5 37.5" stroke="#363c46" strokeWidth="1.2" strokeLinecap="round" />

      {/* Nariz, boquita y bigotes */}
      <polygon points="56,48.5 52.3,45.4 59.7,45.4" fill="#f08aa6" />
      <path d="M56 48.5 Q52.8 53 49.5 50.8 M56 48.5 Q59.2 53 62.5 50.8" fill="none" stroke="#48505c" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M35 48 L18 46 M35 51.5 L19 54" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
      <path d="M77 48 L94 46 M77 51.5 L93 54" stroke="#f8fafc" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}