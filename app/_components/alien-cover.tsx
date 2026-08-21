"use client";

/** Original cover artwork for "Alien Invasion on Earth," drawn in the
 *  site's own gold-line-art style (matching the homepage's constellation
 *  icons) rather than reproducing the book's real, copyrighted cover —
 *  which BriBooks' media host doesn't allow fetching/mirroring anyway. */
export function AlienInvasionCover({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 360"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Alien Invasion on Earth — cover illustration of a saucer over a city skyline"
    >
      <rect width="240" height="360" fill="#0a0a0c" />

      {/* Stars */}
      <g fill="#D4AF37">
        <circle cx="24" cy="30" r="1.2" opacity="0.7" />
        <circle cx="60" cy="18" r="1" opacity="0.5" />
        <circle cx="95" cy="42" r="1.3" opacity="0.6" />
        <circle cx="150" cy="20" r="1" opacity="0.5" />
        <circle cx="190" cy="50" r="1.4" opacity="0.7" />
        <circle cx="210" cy="24" r="1" opacity="0.5" />
        <circle cx="35" cy="70" r="1" opacity="0.4" />
        <circle cx="200" cy="90" r="1.1" opacity="0.5" />
        <circle cx="18" cy="110" r="1" opacity="0.4" />
        <circle cx="220" cy="140" r="1.2" opacity="0.5" />
      </g>

      {/* Moon */}
      <circle cx="196" cy="56" r="16" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.5" />

      {/* Title */}
      <text
        x="120"
        y="108"
        textAnchor="middle"
        fill="#D4AF37"
        fontSize="22"
        fontWeight="700"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        ALIEN INVASION
      </text>
      <text
        x="120"
        y="132"
        textAnchor="middle"
        fill="#D4AF37"
        fontSize="16"
        letterSpacing="4"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        ON EARTH
      </text>

      {/* Light beam */}
      <polygon points="120,205 90,290 150,290" fill="#D4AF37" opacity="0.08" />

      {/* Saucer */}
      <g transform="translate(120,195)">
        <ellipse cx="0" cy="6" rx="34" ry="9" fill="none" stroke="#D4AF37" strokeWidth="1.4" />
        <path
          d="M-16,0 C-16,-14 16,-14 16,0"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.4"
        />
        <circle cx="-18" cy="7" r="1.4" fill="#D4AF37" />
        <circle cx="-6" cy="9" r="1.4" fill="#D4AF37" />
        <circle cx="6" cy="9" r="1.4" fill="#D4AF37" />
        <circle cx="18" cy="7" r="1.4" fill="#D4AF37" />
      </g>

      {/* City skyline */}
      <g stroke="#D4AF37" strokeWidth="1" opacity="0.4" fill="none">
        <rect x="10" y="300" width="18" height="45" />
        <rect x="32" y="285" width="22" height="60" />
        <rect x="58" y="310" width="16" height="35" />
        <rect x="78" y="270" width="24" height="75" />
        <rect x="106" y="295" width="18" height="50" />
        <rect x="128" y="278" width="20" height="67" />
        <rect x="152" y="308" width="16" height="37" />
        <rect x="172" y="288" width="22" height="57" />
        <rect x="198" y="302" width="18" height="43" />
      </g>
      <line x1="0" y1="345" x2="240" y2="345" stroke="#D4AF37" strokeWidth="1" opacity="0.3" />

      {/* Author credit */}
      <text
        x="120"
        y="26"
        textAnchor="middle"
        fill="#A8A294"
        fontSize="9"
        letterSpacing="2"
        fontFamily="Georgia, serif"
      >
        LAKSHYA TRIVEDI
      </text>
    </svg>
  );
}
