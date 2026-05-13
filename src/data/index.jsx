export const CATEGORIES = [
  { id: 'all', label: 'Todos', icon: 'sparkles' },
  { id: 'anime', label: 'Anime', icon: 'star' },
  { id: 'autos', label: 'Autos', icon: 'car' },
  { id: 'argentina', label: 'Argentina', icon: 'flag' },
  { id: 'musica', label: 'Música', icon: 'music' },
  { id: 'memes', label: 'Memes', icon: 'laugh' },
  { id: 'gaming', label: 'Gaming', icon: 'gamepad-2' },
  { id: 'minimal', label: 'Minimal', icon: 'circle' },
  { id: 'frases', label: 'Frases', icon: 'quote' },
];

export const DESIGNS = [
  {
    id: 'shadow-katana', title: 'Shadow Katana', category: 'anime', hot: true, bg: '#FFEDEA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0A0A0A">
        <path d="M40 160 L160 40 L172 52 L52 172 Z"/>
        <circle cx="46" cy="166" r="14"/>
      </g>
      <path d="M120 60 Q140 50 160 60" stroke="#FF632B" stroke-width="6" fill="none" stroke-linecap="round"/>
      <text x="100" y="190" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="16" fill="#0A0A0A">影 — kage</text>
    </svg>`,
  },
  {
    id: 'tokyo-nights', title: 'Tokyo Nights', category: 'anime', bg: '#0A0A0A',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="80" r="44" fill="#FE64A3"/>
      <rect x="60" y="74" width="80" height="6" fill="#0A0A0A"/>
      <rect x="60" y="86" width="80" height="3" fill="#0A0A0A"/>
      <text x="100" y="160" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="22" fill="#fff">TOKYO</text>
      <text x="100" y="182" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" fill="#FE64A3">東京の夜</text>
    </svg>`,
  },
  {
    id: 'demon-eye', title: 'Demon Eye', category: 'anime', bg: '#FFEDE8',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="100" rx="76" ry="36" fill="#fff" stroke="#0A0A0A" stroke-width="6"/>
      <circle cx="100" cy="100" r="28" fill="#FF632B"/>
      <circle cx="100" cy="100" r="14" fill="#0A0A0A"/>
      <path d="M30 100 Q100 60 170 100" stroke="#0A0A0A" stroke-width="6" fill="none"/>
    </svg>`,
  },
  {
    id: 'rs7-silhouette', title: 'RS7 Silhouette', category: 'autos', hot: true, bg: '#F5F5F5',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g fill="#0A0A0A">
        <path d="M20 130 L40 100 Q60 80 100 80 Q140 80 165 95 L180 110 L180 130 L20 130 Z"/>
        <rect x="14" y="128" width="172" height="6"/>
        <circle cx="56" cy="138" r="14" fill="#0A0A0A"/>
        <circle cx="148" cy="138" r="14" fill="#0A0A0A"/>
        <circle cx="56" cy="138" r="6" fill="#fff"/>
        <circle cx="148" cy="138" r="6" fill="#fff"/>
      </g>
      <text x="100" y="170" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="16" letter-spacing="2" fill="#FF632B">QUATTRO</text>
    </svg>`,
  },
  {
    id: 'jdm-legend', title: 'JDM Legend', category: 'autos', bg: '#FFEDEA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="80" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="44" fill="#FF632B" letter-spacing="-2">JDM</text>
      <text x="100" y="118" text-anchor="middle" font-family="serif" font-style="italic" font-size="20" fill="#0A0A0A">since '89</text>
      <line x1="40" y1="138" x2="160" y2="138" stroke="#0A0A0A" stroke-width="3"/>
      <text x="100" y="166" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="11" letter-spacing="3" fill="#0A0A0A">JAPANESE • DOMESTIC • MARKET</text>
    </svg>`,
  },
  {
    id: 'sol-de-mayo', title: 'Sol de Mayo', category: 'argentina', hot: true, bg: '#EFF6FF',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(100 100)">
        ${Array.from({length: 16}).map((_, i) => `<rect x="-3" y="-70" width="6" height="22" fill="#FE872D" transform="rotate(${i*22.5})"/>`).join('')}
        <circle r="36" fill="#FE872D"/>
        <path d="M-14 -8 Q-8 -16 0 -16 Q8 -16 14 -8" stroke="#0A0A0A" stroke-width="2.5" fill="none"/>
        <circle cx="-10" cy="-2" r="2" fill="#0A0A0A"/>
        <circle cx="10" cy="-2" r="2" fill="#0A0A0A"/>
      </g>
    </svg>`,
  },
  {
    id: 'mate-club', title: 'Mate Club', category: 'argentina', bg: '#F8F2E8',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="120" rx="44" ry="48" fill="#0A0A0A"/>
      <ellipse cx="100" cy="105" rx="40" ry="14" fill="#FE872D"/>
      <rect x="105" y="50" width="8" height="68" fill="#A3A3A3" rx="2"/>
      <rect x="100" y="40" width="18" height="14" fill="#A3A3A3" rx="2"/>
      <text x="100" y="186" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="14" letter-spacing="2" fill="#0A0A0A">MATE CLUB</text>
    </svg>`,
  },
  {
    id: 'che-pibe', title: 'Che, pibe', category: 'argentina', bg: '#FFEDEA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="100" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="48" fill="#0A0A0A">che,</text>
      <text x="100" y="146" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="42" fill="#FF632B" letter-spacing="-1">pibe</text>
      <line x1="60" y1="158" x2="140" y2="158" stroke="#0A0A0A" stroke-width="3"/>
    </svg>`,
  },
  {
    id: 'vinyl-soul', title: 'Vinyl Soul', category: 'musica', bg: '#FAFAFA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="68" fill="#0A0A0A"/>
      <circle cx="100" cy="100" r="58" fill="none" stroke="#1f1f1f" stroke-width="1"/>
      <circle cx="100" cy="100" r="48" fill="none" stroke="#1f1f1f" stroke-width="1"/>
      <circle cx="100" cy="100" r="38" fill="none" stroke="#1f1f1f" stroke-width="1"/>
      <circle cx="100" cy="100" r="22" fill="#FF632B"/>
      <circle cx="100" cy="100" r="3" fill="#0A0A0A"/>
    </svg>`,
  },
  {
    id: 'bass-drop', title: 'Bass Drop', category: 'musica', bg: '#0A0A0A',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      ${Array.from({length: 9}).map((_, i) => {
        const h = [30, 60, 90, 120, 140, 120, 90, 60, 30][i];
        return `<rect x="${30 + i*18}" y="${100 - h/2}" width="12" height="${h}" rx="3" fill="#FE64A3"/>`;
      }).join('')}
      <text x="100" y="170" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="18" letter-spacing="3" fill="#fff">BASSDROP</text>
    </svg>`,
  },
  {
    id: 'no-signal', title: 'No Signal', category: 'memes', hot: true, bg: '#F5F5F5',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="60" width="160" height="80" fill="#0A0A0A"/>
      ${['#FF0080','#00FF80','#0080FF','#FFFF00','#FF8000'].map((c, i) => `<rect x="${20 + i*32}" y="60" width="32" height="80" fill="${c}"/>`).join('')}
      <rect x="20" y="60" width="160" height="80" fill="#0A0A0A" opacity="0.3"/>
      <text x="100" y="108" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="22" fill="#fff" letter-spacing="2">NO SIGNAL</text>
      <text x="100" y="170" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="12" fill="#0A0A0A" letter-spacing="2">— 404 —</text>
    </svg>`,
  },
  {
    id: 'chill-vibes', title: 'Chill Vibes', category: 'memes', bg: '#FFEDE8',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="120" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="60" fill="#FF632B">chill</text>
      <text x="100" y="160" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="28" letter-spacing="6" fill="#0A0A0A">VIBES</text>
    </svg>`,
  },
  {
    id: 'pixel-warrior', title: 'Pixel Warrior', category: 'gaming', bg: '#EFF6FF',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
      <g fill="#0A0A0A">
        <rect x="80" y="50" width="40" height="10"/>
        <rect x="70" y="60" width="60" height="10"/>
        <rect x="70" y="70" width="60" height="40"/>
        <rect x="60" y="110" width="80" height="30"/>
      </g>
      <rect x="80" y="80" width="10" height="10" fill="#FF632B"/>
      <rect x="110" y="80" width="10" height="10" fill="#FF632B"/>
      <rect x="90" y="100" width="20" height="6" fill="#fff"/>
      <text x="100" y="178" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#0A0A0A">PLAYER 1</text>
    </svg>`,
  },
  {
    id: 'gg-ez', title: 'GG EZ', category: 'gaming', bg: '#0A0A0A',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="110" text-anchor="middle" font-family="monospace" font-weight="900" font-size="68" fill="#FF632B" letter-spacing="-2">GG EZ</text>
      <text x="100" y="148" text-anchor="middle" font-family="monospace" font-weight="500" font-size="14" fill="#fff" letter-spacing="6">— GLHF —</text>
    </svg>`,
  },
  {
    id: 'circle-line', title: 'Círculo', category: 'minimal', bg: '#FAFAFA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="92" r="42" fill="none" stroke="#0A0A0A" stroke-width="3"/>
      <line x1="40" y1="150" x2="160" y2="150" stroke="#0A0A0A" stroke-width="3"/>
      <text x="100" y="178" text-anchor="middle" font-family="sans-serif" font-weight="500" font-size="11" letter-spacing="6" fill="#0A0A0A">FORM • SPACE</text>
    </svg>`,
  },
  {
    id: 'three-lines', title: 'Tres líneas', category: 'minimal', bg: '#F5F5F5',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="80" x2="160" y2="80" stroke="#0A0A0A" stroke-width="4"/>
      <line x1="40" y1="100" x2="120" y2="100" stroke="#FF632B" stroke-width="4"/>
      <line x1="40" y1="120" x2="80" y2="120" stroke="#0A0A0A" stroke-width="4"/>
    </svg>`,
  },
  {
    id: 'live-slow', title: 'Live slow', category: 'frases', bg: '#F8F2E8',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="86" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="32" fill="#0A0A0A">live slow,</text>
      <text x="100" y="124" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="32" fill="#FF632B">drive fast.</text>
      <line x1="70" y1="142" x2="130" y2="142" stroke="#0A0A0A" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'mas-tarde', title: 'Más tarde', category: 'frases', bg: '#FFEDEA',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="92" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="34" fill="#0A0A0A" letter-spacing="-1">MÁS</text>
      <text x="100" y="138" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="46" fill="#FF632B">tarde.</text>
    </svg>`,
  },
  {
    id: 'cyber-grid', title: 'Cyber Grid', category: 'minimal', bg: '#0A0A0A',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="g" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 0 L0 0 0 14" stroke="#FE64A3" stroke-width="0.5" fill="none"/>
        </pattern>
      </defs>
      <rect x="20" y="40" width="160" height="120" fill="url(#g)"/>
      <text x="100" y="108" text-anchor="middle" font-family="monospace" font-weight="700" font-size="22" fill="#fff" letter-spacing="2">CYBER://</text>
    </svg>`,
  },
  {
    id: 'fileto-criollo', title: 'Fileto Criollo', category: 'argentina', bg: '#FFEDE8',
    svg: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <text x="100" y="84" text-anchor="middle" font-family="serif" font-style="italic" font-weight="700" font-size="28" fill="#FF632B">~ Buenos ~</text>
      <text x="100" y="124" text-anchor="middle" font-family="serif" font-weight="800" font-size="36" fill="#0A0A0A">AIRES</text>
      <text x="100" y="156" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" fill="#0A0A0A">— desde 1880 —</text>
    </svg>`,
  },
];

export function GarmentSVG({ type, color, view }) {
  const id = `${type[0]}${view[0]}`;
  const sh = 'rgba(0,0,0,0.13)';
  const sm = 'rgba(0,0,0,0.08)';
  const hi = 'rgba(255,255,255,0.26)';

  if (type === 'remera') {
    // First sub-path of each view = exact outer silhouette traced by potrace
    const frontSil = 'M2303 5402 c-44 -60 -98 -77 -640 -203 l-518 -120 -515 -195 c-283 -107 -541 -205 -573 -217 c-52 -20 -57 -24 -52 -47 c3 -14 74 -281 158 -595 l153 -570 104 2 c58 1 291 9 518 18 228 9 415 15 417 13 2 -2 8 -223 14 -493 7 -269 16 -665 21 -880 5 -214 12 -541 15 -725 3 -184 8 -354 11 -378 l5 -42 1398 0 c769 0 1400 2 1402 4 4 4 -1 492 -19 1856 -5 360 -7 657 -5 659 1 3 193 10 426 17 232 8 485 16 562 20 l141 6 118 614 c65 338 117 616 115 617 -2 2 -254 83 -559 180 l-555 177 -480 96 c-514 102 -574 120 -630 185 l-25 31 -66 -26 c-245 -98 -534 -113 -769 -39 -44 14 -96 34 -116 44 l-36 18 -20 -27z';
    const backSil  = 'M9461 5399 c-50 -64 -112 -82 -626 -184 l-480 -95 -555 -177 c-305 -97 -557 -178 -559 -180 -2 -1 50 -279 115 -617 l118 -614 141 -6 c77 -4 330 -12 562 -20 233 -7 425 -14 426 -17 2 -2 0 -299 -5 -659 -18 -1364 -23 -1852 -19 -1856 2 -2 633 -4 1402 -4 l1398 0 5 43 c3 23 8 193 11 377 3 184 10 511 15 725 5 215 14 611 21 880 6 270 12 491 14 493 2 2 189 -4 417 -13 227 -9 460 -17 518 -18 l104 -2 153 570 c84 314 155 581 158 595 5 23 0 27 -52 47 -32 12 -290 110 -573 217 l-515 195 -350 81 c-665 154 -687 160 -738 187 -27 15 -59 40 -70 55 -19 26 -21 27 -50 11 -108 -56 -287 -93 -447 -93 -134 0 -251 20 -383 66 -56 19 -109 37 -117 39 -8 3 -26 -9 -39 -26z';
    // Front uses the left half of tshirt.svg (x 0–640); back uses right half (shift image -640)
    // The clipPath transform maps potrace coords to viewport: front=translate(0,640), back=translate(-640,640)
    // viewBox shift centers the shirt body under the design overlay (front: +30px right, back: +30px left)
    const xOff = view === 'front' ? 0 : -640;
    const imgX = xOff;
    const sil   = view === 'front' ? frontSil : backSil;
    const clipTx = `translate(${xOff},640) scale(0.1,-0.1)`;
    const clipId = `sc${id}`;
    const vb = '-10 0 640 640';
    return (
      <svg viewBox={vb} xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <defs>
          <filter id={`ds${id}`} x="-10%" y="-5%" width="120%" height="115%">
            <feDropShadow dx="0" dy="8" stdDeviation="14" floodOpacity="0.13"/>
          </filter>
          <linearGradient id={`gt${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="rgba(255,255,255,0.18)"/>
            <stop offset="40%"  stopColor="rgba(255,255,255,0)"/>
          </linearGradient>
          <linearGradient id={`gb${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="65%"  stopColor="rgba(0,0,0,0)"/>
            <stop offset="100%" stopColor="rgba(0,0,0,0.09)"/>
          </linearGradient>
          <radialGradient id={`gs${id}`} cx="50%" cy="50%" r="62%">
            <stop offset="52%"  stopColor="rgba(0,0,0,0)"/>
            <stop offset="100%" stopColor="rgba(0,0,0,0.13)"/>
          </radialGradient>
          {/* Clip path = exact outer boundary from the provided SVG */}
          <clipPath id={clipId}>
            <path transform={clipTx} d={sil}/>
          </clipPath>
        </defs>

        {/* Color fill clipped to the exact shirt silhouette */}
        <g clipPath={`url(#${clipId})`} filter={`url(#ds${id})`}>
          <rect x="0" y="0" width="640" height="640" fill={color}/>
        </g>

        {/* Depth overlays */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="0" y="0" width="640" height="640" fill={`url(#gs${id})`}/>
          <rect x="0" y="0" width="640" height="640" fill={`url(#gt${id})`}/>
          <rect x="0" y="0" width="640" height="640" fill={`url(#gb${id})`}/>
        </g>

        {/* Professional line art on top */}
        <image href="/assets/tshirt.svg" x={imgX} y="0" width="1280" height="640"/>
      </svg>
    );
  }

  /* ── HOODIE ─────────────────────────────────────── */
  const frontBody = 'M 158,120 C 174,114 187,120 200,122 C 213,120 226,114 242,120 C 294,72 390,132 394,188 L 344,208 C 322,208 300,200 290,204 L 290,454 Q 200,470 110,454 L 110,204 C 100,200 78,208 56,208 L 6,188 C 10,132 106,72 158,120 Z';
  const backBody  = 'M 152,124 C 168,116 184,122 200,124 C 216,122 232,116 248,124 C 300,76 390,134 394,190 L 344,210 C 322,210 300,202 290,206 L 290,456 Q 200,472 110,456 L 110,206 C 100,202 78,210 56,210 L 6,190 C 10,134 100,76 152,124 Z';
  const hoodFront = 'M 154,124 C 140,82 152,24 200,20 C 248,24 260,82 246,124 C 232,116 218,110 200,110 C 182,110 168,116 154,124 Z';
  const hoodBack  = 'M 146,128 C 128,86 138,14 200,10 C 262,14 272,86 254,128 C 238,118 220,112 200,112 C 180,112 162,118 146,128 Z';
  const body2 = view === 'front' ? frontBody : backBody;

  return (
    <svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <defs>
        <filter id={`ds${id}`} x="-14%" y="-6%" width="128%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="14" floodOpacity="0.14"/>
        </filter>
        <linearGradient id={`gt${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="rgba(255,255,255,0.20)"/>
          <stop offset="40%"  stopColor="rgba(255,255,255,0)"/>
        </linearGradient>
        <linearGradient id={`gb${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="64%"  stopColor="rgba(0,0,0,0)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.09)"/>
        </linearGradient>
        <radialGradient id={`gs${id}`} cx="50%" cy="50%" r="65%">
          <stop offset="50%"  stopColor="rgba(0,0,0,0)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0.15)"/>
        </radialGradient>
        <radialGradient id={`ghsh${id}`} cx="50%" cy="100%" r="55%">
          <stop offset="0%"   stopColor="rgba(0,0,0,0.12)"/>
          <stop offset="100%" stopColor="rgba(0,0,0,0)"/>
        </radialGradient>
      </defs>

      {/* Hood layer (behind body on front, dominant on back) */}
      {view === 'front' ? (
        <>
          <path d={hoodFront} fill={color} stroke={sh} strokeWidth="1.4"/>
          <path d={hoodFront} fill={`url(#gs${id})`} stroke="none"/>
          <path d={hoodFront} fill={`url(#gt${id})`} stroke="none"/>
          {/* Hood center seam */}
          <path d="M 200,20 L 200,110" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="3 4" strokeLinecap="round"/>
          {/* Hood edge highlight */}
          <path d="M 154,124 C 140,82 152,24 200,20 C 248,24 260,82 246,124"
                fill="none" stroke={hi} strokeWidth="1.2" strokeLinecap="round"/>
          {/* Shadow cast by hood on body */}
          <path d="M 154,124 C 168,116 182,110 200,110 C 218,110 232,116 246,124 C 238,138 220,148 200,150 C 180,148 162,138 154,124 Z"
                fill={`url(#ghsh${id})`} stroke="none"/>
        </>
      ) : (
        <>
          <path d={hoodBack} fill={color} stroke={sh} strokeWidth="1.4"/>
          <path d={hoodBack} fill={`url(#gs${id})`} stroke="none"/>
          <path d={hoodBack} fill={`url(#gt${id})`} stroke="none"/>
          {/* Hood center seam */}
          <path d="M 200,10 L 200,128" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="3 4" strokeLinecap="round"/>
          {/* Hood outer edge highlight */}
          <path d="M 146,128 C 128,86 138,14 200,10 C 262,14 272,86 254,128"
                fill="none" stroke={hi} strokeWidth="1.4" strokeLinecap="round"/>
          {/* Hood inner rim */}
          <path d="M 154,130 C 168,120 182,114 200,114 C 218,114 232,120 246,130"
                fill="none" stroke={sm} strokeWidth="1.5" strokeLinecap="round"/>
        </>
      )}

      {/* Body */}
      <g filter={`url(#ds${id})`}>
        <path d={body2} fill={color} stroke={sh} strokeWidth="1.4"/>
      </g>
      <path d={body2} fill={`url(#gs${id})`} stroke="none"/>
      <path d={body2} fill={`url(#gt${id})`} stroke="none"/>
      <path d={body2} fill={`url(#gb${id})`} stroke="none"/>

      {/* Collar rib */}
      {view === 'front' ? (
        <>
          <path d="M 166,121 C 178,115 190,120 200,122 C 210,120 222,115 234,121 C 222,118 210,124 200,126 C 190,124 178,118 166,121 Z"
                fill={sh} stroke="none" opacity="0.8"/>
          {/* Drawstring eyelets */}
          <circle cx="188" cy="130" r="3.2" fill="none" stroke={sh} strokeWidth="1.8"/>
          <circle cx="212" cy="130" r="3.2" fill="none" stroke={sh} strokeWidth="1.8"/>
          <circle cx="188" cy="130" r="1.2" fill={sh}/>
          <circle cx="212" cy="130" r="1.2" fill={sh}/>
          {/* Drawstrings */}
          <path d="M 188,133 C 187,155 182,190 174,228" fill="none" stroke={sm} strokeWidth="2.8" strokeLinecap="round"/>
          <path d="M 212,133 C 213,155 218,190 226,228" fill="none" stroke={sm} strokeWidth="2.8" strokeLinecap="round"/>
          {/* Aglet tips */}
          <rect x="170" y="228" width="8" height="18" rx="3.5" fill={sh} stroke={sm} strokeWidth="0.9"/>
          <line x1="172" y1="233" x2="176" y2="233" stroke={hi} strokeWidth="0.8"/>
          <rect x="222" y="228" width="8" height="18" rx="3.5" fill={sh} stroke={sm} strokeWidth="0.9"/>
          <line x1="224" y1="233" x2="228" y2="233" stroke={hi} strokeWidth="0.8"/>
          {/* Kangaroo pocket */}
          <rect x="140" y="292" width="120" height="90" rx="10" fill={sh} stroke={sm} strokeWidth="1.3" opacity="0.55"/>
          <path d="M 200,292 L 200,382" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="2 3" strokeLinecap="round" opacity="0.7"/>
          {/* Hand-hole curves */}
          <path d="M 140,300 C 152,292 164,290 170,300" fill="none" stroke={sm} strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
          <path d="M 260,300 C 248,292 236,290 230,300" fill="none" stroke={sm} strokeWidth="1" strokeLinecap="round" opacity="0.6"/>
        </>
      ) : (
        <>
          <path d="M 160,124 C 172,118 186,122 200,124 C 214,122 228,118 240,124 C 228,121 214,126 200,128 C 186,126 172,121 160,124 Z"
                fill={sh} stroke="none" opacity="0.8"/>
          {/* Center back seam */}
          <path d="M 200,130 L 200,448" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="3 5" strokeLinecap="round"/>
        </>
      )}

      {/* Sleeve cuffs */}
      <path d="M 6,188 C 14,174 46,186 56,208 C 40,206 14,198 6,188 Z" fill={sh} stroke="none" opacity="0.7"/>
      <path d="M 7,187 C 15,178 44,187 54,206" fill="none" stroke={hi} strokeWidth="0.9" strokeLinecap="round"/>
      <path d="M 394,188 C 386,174 354,186 344,208 C 360,206 386,198 394,188 Z" fill={sh} stroke="none" opacity="0.7"/>
      <path d="M 393,187 C 385,178 356,187 346,206" fill="none" stroke={hi} strokeWidth="0.9" strokeLinecap="round"/>

      {/* Underarm shadow */}
      <ellipse cx="110" cy="212" rx="13" ry="5" fill="rgba(0,0,0,0.09)" transform="rotate(-18 110 212)"/>
      <ellipse cx="290" cy="212" rx="13" ry="5" fill="rgba(0,0,0,0.09)" transform="rotate(18 290 212)"/>

      {/* Side seams */}
      <path d="M 110,236 L 110,446" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="3 4" strokeLinecap="round"/>
      <path d="M 290,236 L 290,446" fill="none" stroke={sm} strokeWidth="1" strokeDasharray="3 4" strokeLinecap="round"/>

      {/* Ribbed hem band */}
      <path d="M 112,456 Q 200,468 288,456 Q 200,464 112,456 Z" fill={sh} stroke="none" opacity="0.7"/>
      <path d="M 114,456 Q 200,466 286,456" fill="none" stroke={hi} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}

export const PRODUCTS = [
  {
    id: 'remera', name: 'Remera', sub: 'Algodón premium 180g', price: 14990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'blanco', name: 'Blanco', hex: '#FFFFFF' },
      { id: 'negro', name: 'Negro', hex: '#0A0A0A' },
      { id: 'gris', name: 'Gris jaspeado', hex: '#A8A8A8' },
      { id: 'arena', name: 'Arena', hex: '#E8DCC4' },
      { id: 'oliva', name: 'Oliva', hex: '#5B6B3F' },
      { id: 'naranja', name: 'Naranja', hex: '#FF632B' },
    ],
  },
  {
    id: 'buzo', name: 'Buzo con capucha', sub: 'Frisa pesada 360g', price: 28990,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { id: 'negro', name: 'Negro', hex: '#0A0A0A' },
      { id: 'gris', name: 'Gris melange', hex: '#9A9A9A' },
      { id: 'arena', name: 'Arena', hex: '#E8DCC4' },
      { id: 'verde', name: 'Verde militar', hex: '#3D4A2F' },
      { id: 'borgona', name: 'Borgoña', hex: '#6B1E2A' },
      { id: 'azul', name: 'Azul noche', hex: '#1A2540' },
    ],
  },
];

export const PLACEMENTS = [
  { id: 'pecho-centro', label: 'Pecho centro', sub: '15×15 cm', view: 'front', x: 0.36, y: 0.32, w: 0.28, h: 0.22 },
  { id: 'pecho-izq', label: 'Pecho izquierdo', sub: '8×8 cm', view: 'front', x: 0.28, y: 0.30, w: 0.13, h: 0.10 },
  { id: 'espalda', label: 'Espalda completa', sub: '30×30 cm', view: 'back', x: 0.22, y: 0.30, w: 0.56, h: 0.42 },
  { id: 'espalda-cuello', label: 'Espalda cuello', sub: '20×6 cm', view: 'back', x: 0.30, y: 0.20, w: 0.40, h: 0.07 },
];

export function calcPrice(unit, qty) {
  let discount = 0;
  if (qty >= 10) discount = 0.20;
  else if (qty >= 5) discount = 0.12;
  else if (qty >= 3) discount = 0.07;
  const subtotal = unit * qty;
  const total = Math.round(subtotal * (1 - discount));
  return { subtotal, discount, total, off: subtotal - total };
}

export function fmtMoney(n) {
  return '$' + n.toLocaleString('es-AR');
}

export const TESTIMONIALS = [
  { name: 'Lucía M.', city: 'CABA', stars: 5, text: 'Pedí 8 remeras para el cumple de mi novio, todas distintas. Quedaron increíbles y llegaron en 4 días.' },
  { name: 'Mateo R.', city: 'Córdoba', stars: 5, text: 'La calidad del estampado es muy superior al vinilo. Lo lavé mil veces y sigue como el primer día.' },
  { name: 'Sofi G.', city: 'Rosario', stars: 5, text: 'Atención por WhatsApp diez puntos. Me ayudaron a ajustar el diseño antes de imprimir.' },
];

export const FAQ = [
  { q: '¿Cuánto tarda mi pedido?', a: 'La producción tarda entre 3 y 5 días hábiles. Una vez listo, te avisamos por WhatsApp y se despacha por correo o se retira por el showroom (CABA).' },
  { q: '¿Cómo se paga?', a: 'Una vez confirmás los detalles del pedido por WhatsApp, te enviamos un link de pago (Mercado Pago) o CBU para transferencia bancaria. No hay pago online en el sitio todavía.' },
  { q: '¿Qué es el estampado DTF?', a: 'DTF (Direct to Film) es una técnica de impresión que transfiere el diseño a la prenda con calor. El resultado es flexible, resistente al lavado y tiene una definición altísima en cualquier color de tela.' },
  { q: '¿Puedo subir mi propio diseño?', a: 'Por ahora no desde la web, pero podés mandarnos tu archivo por WhatsApp después de elegir la prenda. Aceptamos PNG, AI, PDF o SVG en alta resolución.' },
  { q: '¿Hacen envíos a todo el país?', a: 'Sí, despachamos por Correo Argentino y Andreani a todo el país. El costo se calcula según el destino al confirmar el pedido.' },
  { q: '¿Hay descuentos por cantidad?', a: '¡Sí! 7% en pedidos de 3-4 unidades, 12% en 5-9 y 20% desde 10 unidades. Ideal para regalos grupales, eventos, equipos y empresas.' },
];
