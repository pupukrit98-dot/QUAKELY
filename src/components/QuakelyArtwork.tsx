import React from 'react';

export function QuakelyCrestLogo({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Quakely"
    >
      <defs>
        <radialGradient id="crestGlow" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#091B3A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ringGrad" x1="20" y1="20" x2="140" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="globeGrad" x1="45" y1="32" x2="115" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#0284C7" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#082F49" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="ribbonGrad" x1="25" y1="100" x2="135" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B2552" />
          <stop offset="50%" stopColor="#1E549F" />
          <stop offset="100%" stopColor="#0B2552" />
        </linearGradient>
      </defs>

      <circle cx="80" cy="78" r="76" fill="url(#crestGlow)" />

      {/* Outer shield/crest rings */}
      <circle cx="80" cy="76" r="57" stroke="url(#ringGrad)" strokeWidth="2.8" />
      <circle cx="80" cy="76" r="50" stroke="#BAE6FD" strokeWidth="1.1" strokeOpacity="0.5" strokeDasharray="3 4" />

      {/* Top star spark */}
      <path
        d="M80 11L82.4 18.6L90 21L82.4 23.4L80 31L77.6 23.4L70 21L77.6 18.6L80 11Z"
        fill="#F0F9FF"
      />

      {/* Globe */}
      <circle cx="80" cy="72" r="36" fill="url(#globeGrad)" stroke="#BAE6FD" strokeWidth="1.6" />

      {/* Latitude/Longitude subtle lines */}
      <ellipse cx="80" cy="72" rx="18" ry="36" stroke="#7DD3FC" strokeOpacity="0.3" strokeWidth="1" />
      <line x1="44" y1="72" x2="116" y2="72" stroke="#7DD3FC" strokeOpacity="0.3" strokeWidth="1" />

      {/* Archipelago silhouettes */}
      <path
        d="M54 66C57 62 63 63 65 67C67 71 64 75 60 74C56 73 52 69 54 66Z"
        fill="#E0F2FE"
        fillOpacity="0.92"
      />
      <path
        d="M68 60C73 57 80 58 83 62C85 66 82 71 77 71C72 71 66 65 68 60Z"
        fill="#F0F9FF"
        fillOpacity="0.95"
      />
      <path
        d="M86 64C90 61 96 63 98 67C99 71 95 75 90 73C86 71 84 67 86 64Z"
        fill="#BAE6FD"
        fillOpacity="0.9"
      />
      <path
        d="M64 77C72 76 83 76 91 78C93 79 90 83 85 83C77 83 67 81 64 77Z"
        fill="#7DD3FC"
        fillOpacity="0.88"
      />

      {/* Orbital swish */}
      <ellipse
        cx="80"
        cy="72"
        rx="48"
        ry="15"
        transform="rotate(-18 80 72)"
        stroke="#BAE6FD"
        strokeWidth="1.8"
        strokeOpacity="0.75"
      />

      {/* Seismic pulse */}
      <path
        d="M12 74H40L46 63L52 84L58 58L64 81L70 74H148"
        stroke="#BAE6FD"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Open book */}
      <path
        d="M48 124C57 118 71 120 80 127C89 120 103 118 112 124V134C102 128 89 129 80 136C71 129 58 128 48 134V124Z"
        fill="#0E3466"
        stroke="#BAE6FD"
        strokeWidth="1.6"
      />
      <path d="M80 127V136" stroke="#E0F2FE" strokeWidth="1.3" />

      {/* Ribbon */}
      <path
        d="M24 101C45 95 115 95 136 101L130 119C110 113 50 113 30 119L24 101Z"
        fill="url(#ribbonGrad)"
        stroke="#BAE6FD"
        strokeWidth="1.6"
      />
      <text
        x="80"
        y="112"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Outfit, sans-serif"
        fontWeight="800"
        fontSize="14.5"
        letterSpacing="1.8"
      >
        QUAKELY
      </text>
    </svg>
  );
}

export function QuakelyMascot({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Maskot relawan kesiapsiagaan Quakely"
    >
      <defs>
        <linearGradient id="jacketGrad" x1="70" y1="130" x2="155" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A6D" />
          <stop offset="100%" stopColor="#0D1E3F" />
        </linearGradient>
        <linearGradient id="megaphoneBody" x1="30" y1="120" x2="105" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      <circle cx="132" cy="116" r="76" fill="#38BDF8" fillOpacity="0.14" />

      {/* Exclamation marks matching reference */}
      <path d="M46 74L39 58" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="49" cy="83" r="2.6" fill="#F59E0B" />
      <path d="M32 88L20 77" stroke="#FBBF24" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="37" cy="95" r="2.3" fill="#FBBF24" />

      {/* Hair back */}
      <ellipse cx="136" cy="84" rx="46" ry="44" fill="#1E293B" />

      {/* Jacket */}
      <path
        d="M94 142C94 130 112 124 136 124C160 124 176 132 178 148L184 206H88L94 142Z"
        fill="url(#jacketGrad)"
        stroke="#60A5FA"
        strokeWidth="2.2"
      />
      <path d="M136 128V206" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.7" />
      <circle cx="154" cy="166" r="10.5" fill="#0EA5E9" fillOpacity="0.35" stroke="#BAE6FD" strokeWidth="1.6" />
      <path d="M148 166H160" stroke="#F0F9FF" strokeWidth="1.6" strokeLinecap="round" />

      {/* Head */}
      <circle cx="136" cy="90" r="36" fill="#FDE6D8" stroke="#0F172A" strokeWidth="2.2" />

      {/* Hair bangs */}
      <path
        d="M96 86C96 57 116 42 138 42C164 42 182 58 181 86C174 74 166 70 158 76C152 67 141 64 132 74C125 65 113 68 108 79C103 75 99 80 96 86Z"
        fill="#1E293B"
      />
      <path d="M126 42L133 31L139 43" fill="#1E293B" />

      {/* Eyes & blush */}
      <ellipse cx="122" cy="92" rx="4.4" ry="5.6" fill="#0F172A" />
      <circle cx="123.5" cy="90" r="1.6" fill="#FFFFFF" />
      <ellipse cx="148" cy="92" rx="4.4" ry="5.6" fill="#0F172A" />
      <circle cx="149.5" cy="90" r="1.6" fill="#FFFFFF" />
      <ellipse cx="114" cy="101" rx="4.5" ry="2.2" fill="#FDA4AF" fillOpacity="0.7" />
      <ellipse cx="155" cy="101" rx="4.5" ry="2.2" fill="#FDA4AF" fillOpacity="0.7" />

      {/* Smile */}
      <path
        d="M128 103C131 112 140 112 143 103Z"
        fill="#F43F5E"
        stroke="#0F172A"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Megaphone */}
      <g transform="rotate(-14 78 140)">
        <path
          d="M42 114L98 130V154L42 170C36 170 32 158 32 142C32 126 36 114 42 114Z"
          fill="url(#megaphoneBody)"
          stroke="#1E293B"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <ellipse cx="42" cy="142" rx="8" ry="27" fill="#1E3A5F" stroke="#0F172A" strokeWidth="2" />
        <rect x="96" y="132" width="16" height="20" rx="4" fill="#3B82F6" stroke="#0F172A" strokeWidth="2" />
        <path d="M76 154L79 175H90L87 154" fill="#1E293B" />
      </g>

      <circle cx="96" cy="158" r="9" fill="#FDE6D8" stroke="#0F172A" strokeWidth="2" />
      <circle cx="174" cy="148" r="9" fill="#FDE6D8" stroke="#0F172A" strokeWidth="2" />
    </svg>
  );
}

export function HeroNightSkyBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="skyBase" x1="0" y1="0" x2="1200" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#091D40" />
          <stop offset="45%" stopColor="#153B75" />
          <stop offset="100%" stopColor="#0A1F44" />
        </linearGradient>
        <radialGradient id="moonHalo" cx="79%" cy="22%" r="38%">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.6" />
          <stop offset="35%" stopColor="#7DD3FC" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#091D40" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="crestSkyHalo" cx="30%" cy="54%" r="28%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#091D40" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="420" fill="url(#skyBase)" />
      <rect width="1200" height="420" fill="url(#moonHalo)" />
      <rect width="1200" height="420" fill="url(#crestSkyHalo)" />

      {/* Bright Full Moon on Upper Right */}
      <circle cx="945" cy="96" r="56" fill="#E0F2FE" fillOpacity="0.24" />
      <circle cx="945" cy="96" r="39" fill="#F8FAFC" fillOpacity="0.45" />

      {/* Dramatic Sky Clouds / Silhouette */}
      <path
        d="M0 160C95 120 210 135 310 170C420 110 580 120 710 175C830 130 980 140 1200 185V420H0V160Z"
        fill="#0B234A"
        fillOpacity="0.42"
      />

      {/* Utility Pole & Cityscape Silhouette on Right */}
      <g opacity="0.72" fill="#07152E" stroke="#07152E">
        <line x1="896" y1="120" x2="882" y2="330" strokeWidth="5" />
        <line x1="868" y1="145" x2="918" y2="140" strokeWidth="3.5" />
        <line x1="864" y1="168" x2="916" y2="163" strokeWidth="3" />
        <path d="M980 330V215H1038V175H1098V230H1142V150H1200V330H980Z" />
        <path d="M770 330V255H825V235H870V270H930V245H985V330H770Z" />
      </g>

      {/* Mountain / Horizon Ridge */}
      <path
        d="M0 295L150 232L320 288L510 236L710 295L890 250L1060 288L1200 245V420H0V295Z"
        fill="#091C3C"
        fillOpacity="0.78"
      />

      {/* Glowing Pulse Line Running Across Hero */}
      <path
        d="M0 218H132L144 190L154 246L164 166L174 236L186 218H828L840 192L850 244L860 170L870 232L880 218H1200"
        stroke="#BAE6FD"
        strokeOpacity="0.6"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bottom Fade into Main Canvas */}
      <linearGradient id="bottomFade" x1="0" y1="300" x2="0" y2="420" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0A1E3F" stopOpacity="0" />
        <stop offset="100%" stopColor="#0A1E3F" stopOpacity="1" />
      </linearGradient>
      <rect y="300" width="1200" height="120" fill="url(#bottomFade)" />
    </svg>
  );
}

export function SidebarSkylineArtwork() {
  return (
    <svg
      viewBox="0 0 240 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto opacity-85 pointer-events-none select-none"
      aria-hidden="true"
    >
      <path
        d="M0 96V60H20V42H44V60H62V32H94V62H116V46H142V64H166V36H194V58H216V48H240V96H0Z"
        fill="#051024"
      />
      <rect x="70" y="40" width="5" height="6" fill="#38BDF8" fillOpacity="0.5" />
      <rect x="81" y="40" width="5" height="6" fill="#38BDF8" fillOpacity="0.4" />
      <rect x="174" y="44" width="5" height="6" fill="#7DD3FC" fillOpacity="0.45" />
      <path d="M0 72L45 58L92 74L148 56L205 72L240 62V96H0V72Z" fill="#071733" fillOpacity="0.75" />
    </svg>
  );
}

export function SeismographPreview() {
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="120" height="84" rx="10" fill="#E2E8F0" />
      <path d="M0 21H120M0 42H120M0 63H120" stroke="#CBD5E1" strokeWidth="1" />
      <path d="M30 0V84M60 0V84M90 0V84" stroke="#CBD5E1" strokeWidth="1" />
      <path
        d="M6 42H28L33 34L38 50L44 26L49 58L55 14L61 72L67 20L73 60L78 32L83 49L88 42H114"
        stroke="#DC2626"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="88" cy="42" r="3" fill="#0F172A" />
    </svg>
  );
}

export function PulseDivider() {
  return (
    <svg
      viewBox="0 0 120 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-24 h-6 shrink-0"
      aria-hidden="true"
    >
      <path
        d="M2 15H36L43 6L49 23L55 3L61 21L67 15H118"
        stroke="#7DD3FC"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
