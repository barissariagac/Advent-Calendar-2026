import { ArtworkType } from '../data/adventData';

interface DayArtworkProps {
  type: ArtworkType;
  caption: string;
}

export function DayArtwork({ type, caption }: DayArtworkProps) {
  const renderArtwork = () => {
    switch (type) {
      case 'capsule':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <defs>
              <linearGradient id="bgCap" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FCECEF" />
                <stop offset="100%" stopColor="#FAF2EB" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#bgCap)" />
            <circle cx="95" cy="36" r="2.5" fill="#DF484D" className="twinkle-1" />
            <circle cx="268" cy="40" r="3" fill="#EE8C9B" className="twinkle-2" />
            <path d="M236 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#E4A95B" className="twinkle-3" />
            <path
              d="M122 26l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"
              fill="#DF484D"
              opacity="0.65"
              className="twinkle-2"
            />
            <g className="float-soft">
              <rect
                x="134"
                y="34"
                width="34"
                height="40"
                rx="4"
                transform="rotate(-11 151 54)"
                fill="#FFFFFF"
                stroke="#EE8C9B"
                strokeWidth="1.4"
              />
              <rect
                x="139"
                y="39"
                width="24"
                height="22"
                rx="2"
                transform="rotate(-11 151 54)"
                fill="#FCECEF"
              />
              <circle cx="148" cy="47" r="3" fill="#DF484D" opacity="0.65" />
              <rect
                x="192"
                y="38"
                width="38"
                height="28"
                rx="4"
                transform="rotate(9 211 52)"
                fill="#FFFFFF"
                stroke="#DF484D"
                strokeWidth="1.3"
              />
              <path
                d="M194 42l17 12 17-10"
                fill="none"
                stroke="#EE8C9B"
                strokeWidth="1.3"
                transform="rotate(9 211 52)"
              />
            </g>
            <path d="M118 82h124v46a6 6 0 01-6 6H124a6 6 0 01-6-6V82z" fill="#DF484D" />
            <rect x="110" y="72" width="140" height="14" rx="4" fill="#EE8C9B" />
            <rect x="171" y="72" width="18" height="62" fill="#FAF6F3" opacity="0.88" />
            <rect x="157" y="96" width="46" height="18" rx="9" fill="#FFFFFF" />
            <text
              x="180"
              y="108.5"
              textAnchor="middle"
              fontFamily="Playfair Display, serif"
              fontSize="10.5"
              fontWeight="600"
              fill="#DF484D"
            >
              2026
            </text>
          </svg>
        );
      case 'vinyl':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FCECEF" />
            <rect
              x="92"
              y="20"
              width="176"
              height="110"
              rx="16"
              fill="#FFFFFF"
              stroke="#EE8C9B"
              strokeWidth="1.5"
            />
            <g className="spin-vinyl" style={{ transformOrigin: '162px 75px' }}>
              <circle cx="162" cy="75" r="42" fill="#2E2225" />
              <circle
                cx="162"
                cy="75"
                r="35"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
              <circle
                cx="162"
                cy="75"
                r="28"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <circle cx="162" cy="75" r="16" fill="#DF484D" />
              <circle cx="162" cy="75" r="4.5" fill="#FAF6F3" />
              <path
                d="M162 59 A16 16 0 0 1 178 75"
                fill="none"
                stroke="#FCECEF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <circle cx="242" cy="40" r="7" fill="#EE8C9B" />
            <path
              d="M242 40 L226 88 L215 95"
              fill="none"
              stroke="#867378"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g className="float-soft" fill="none" stroke="#DF484D" strokeWidth="1.6" strokeLinecap="round">
              <path d="M56 62v-18l12-3v18" />
              <circle cx="53" cy="63" r="3" fill="#DF484D" />
              <circle cx="65" cy="60" r="3" fill="#DF484D" />
              <path d="M292 78v-16l10-2v16" stroke="#EE8C9B" />
              <circle cx="289" cy="79" r="2.8" fill="#EE8C9B" stroke="none" />
              <circle cx="299" cy="77" r="2.8" fill="#EE8C9B" stroke="none" />
            </g>
          </svg>
        );
      case 'morningCup':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FAF2EB" />
            <polygon points="0,0 165,0 245,150 65,150" fill="#FFFFFF" opacity="0.55" />
            <circle cx="72" cy="34" r="16" fill="#EE8C9B" opacity="0.35" />
            <path
              d="M166 64 C162 54, 170 46, 166 36"
              fill="none"
              stroke="#DF484D"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
              className="steam-1"
            />
            <path
              d="M180 60 C176 48, 184 40, 180 28"
              fill="none"
              stroke="#EE8C9B"
              strokeWidth="2"
              strokeLinecap="round"
              className="steam-2"
            />
            <path
              d="M194 64 C190 54, 198 46, 194 36"
              fill="none"
              stroke="#DF484D"
              strokeOpacity="0.4"
              strokeWidth="2"
              strokeLinecap="round"
              className="steam-3"
            />
            <path d="M148 72h64v32a24 24 0 01-24 24h-16a24 24 0 01-24-24V72z" fill="#DF484D" />
            <path
              d="M212 80h10a12 12 0 010 24h-10"
              fill="none"
              stroke="#DF484D"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <ellipse cx="180" cy="72" rx="32" ry="6" fill="#EE8C9B" />
            <ellipse cx="180" cy="129" rx="48" ry="6" fill="#FFFFFF" stroke="#EE8C9B" strokeWidth="1.5" />
          </svg>
        );
      case 'cafeTable':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FAF2EB" />
            <line x1="180" y1="0" x2="180" y2="26" stroke="#867378" strokeWidth="1.8" />
            <polygon points="154,48 206,48 250,145 110,145" fill="#FDE6B8" opacity="0.32" />
            <path d="M158 48a22 22 0 0144 0z" fill="#DF484D" />
            <circle cx="180" cy="50" r="5" fill="#FDE6B8" />
            <rect x="122" y="96" width="22" height="20" rx="5" fill="#EE8C9B" />
            <path d="M122 101h-5a5 5 0 000 10h5" fill="none" stroke="#EE8C9B" strokeWidth="2.5" />
            <rect x="216" y="96" width="22" height="20" rx="5" fill="#DF484D" />
            <path d="M238 101h5a5 5 0 010 10h-5" fill="none" stroke="#DF484D" strokeWidth="2.5" />
            <rect
              x="96"
              y="116"
              width="168"
              height="9"
              rx="4.5"
              fill="#FFFFFF"
              stroke="#EE8C9B"
              strokeWidth="1.5"
            />
            <line x1="180" y1="125" x2="180" y2="150" stroke="#867378" strokeWidth="3" />
          </svg>
        );
      case 'filmFrame':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FCECEF" />
            <rect x="24" y="28" width="312" height="94" rx="10" fill="#2E2225" />
            <g fill="#FAF6F3" opacity="0.85">
              <rect x="40" y="35" width="12" height="8" rx="2" />
              <rect x="68" y="35" width="12" height="8" rx="2" />
              <rect x="96" y="35" width="12" height="8" rx="2" />
              <rect x="124" y="35" width="12" height="8" rx="2" />
              <rect x="152" y="35" width="12" height="8" rx="2" />
              <rect x="180" y="35" width="12" height="8" rx="2" />
              <rect x="208" y="35" width="12" height="8" rx="2" />
              <rect x="236" y="35" width="12" height="8" rx="2" />
              <rect x="264" y="35" width="12" height="8" rx="2" />
              <rect x="292" y="35" width="12" height="8" rx="2" />
              <rect x="40" y="107" width="12" height="8" rx="2" />
              <rect x="68" y="107" width="12" height="8" rx="2" />
              <rect x="96" y="107" width="12" height="8" rx="2" />
              <rect x="124" y="107" width="12" height="8" rx="2" />
              <rect x="152" y="107" width="12" height="8" rx="2" />
              <rect x="180" y="107" width="12" height="8" rx="2" />
              <rect x="208" y="107" width="12" height="8" rx="2" />
              <rect x="236" y="107" width="12" height="8" rx="2" />
              <rect x="264" y="107" width="12" height="8" rx="2" />
              <rect x="292" y="107" width="12" height="8" rx="2" />
            </g>
            <rect x="40" y="50" width="84" height="50" rx="4" fill="#EE8C9B" opacity="0.55" />
            <rect x="138" y="50" width="84" height="50" rx="4" fill="#FAF2EB" />
            <circle cx="198" cy="64" r="7" fill="#DF484D" opacity="0.8" />
            <path d="M138 92 Q165 72 192 86 T222 82 L222 100 L138 100 Z" fill="#EE8C9B" />
            <rect x="236" y="50" width="84" height="50" rx="4" fill="#DF484D" opacity="0.45" />
          </svg>
        );
      case 'windowMemory':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FAF2EB" />
            <polygon points="136,118 224,118 276,150 96,150" fill="#FDE6B8" opacity="0.42" />
            <path d="M136 62a44 44 0 0188 0v56h-88V62z" fill="#FCECEF" stroke="#DF484D" strokeWidth="2.5" />
            <circle cx="196" cy="54" r="10" fill="#FDE6B8" />
            <path
              d="M150 78h26a8 8 0 000-16 11 11 0 00-21-2 7 7 0 00-5 18z"
              fill="#FFFFFF"
              className="float-soft"
            />
            <line x1="180" y1="18" x2="180" y2="118" stroke="#DF484D" strokeWidth="2" />
            <line x1="136" y1="74" x2="224" y2="74" stroke="#DF484D" strokeWidth="2" />
            <rect x="128" y="116" width="104" height="7" rx="3.5" fill="#EE8C9B" />
          </svg>
        );
      case 'letterSeal':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#FCECEF" />
            <path d="M98 118 Q112 72 132 36" fill="none" stroke="#EE8C9B" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="107" cy="86" rx="9" ry="4" transform="rotate(-35 107 86)" fill="#EE8C9B" opacity="0.7" />
            <ellipse cx="122" cy="60" rx="8" ry="4" transform="rotate(28 122 60)" fill="#EE8C9B" opacity="0.7" />
            <g className="float-soft">
              <rect
                x="118"
                y="38"
                width="124"
                height="78"
                rx="10"
                fill="#FFFFFF"
                stroke="#EE8C9B"
                strokeWidth="1.6"
              />
              <path
                d="M120 42l60 42 60-42"
                fill="none"
                stroke="#EE8C9B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <circle cx="180" cy="82" r="13" fill="#DF484D" />
              <path
                d="M180 87.5l-4.5-4.3a3.2 3.2 0 014.5-4.5 3.2 3.2 0 014.5 4.5L180 87.5z"
                fill="#FCECEF"
              />
            </g>
          </svg>
        );
      case 'nightSky':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <defs>
              <linearGradient id="nightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2E2225" />
                <stop offset="100%" stopColor="#4A3238" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#nightGrad)" />
            <path d="M196 42a26 26 0 1026 38 20 20 0 11-26-38z" fill="#FCECEF" className="float-soft" />
            <circle cx="88" cy="44" r="2.2" fill="#FDE6B8" className="twinkle-1" />
            <circle cx="126" cy="96" r="1.8" fill="#EE8C9B" className="twinkle-2" />
            <circle cx="268" cy="48" r="2.5" fill="#FCECEF" className="twinkle-3" />
            <circle cx="294" cy="94" r="2" fill="#FDE6B8" className="twinkle-1" />
            <circle cx="62" cy="102" r="1.6" fill="#FCECEF" className="twinkle-2" />
            <path
              d="M134 38l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z"
              fill="#FDE6B8"
              className="twinkle-3"
            />
            <path
              d="M244 96l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"
              fill="#EE8C9B"
              className="twinkle-1"
            />
          </svg>
        );
      case 'evening2029':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <rect width="360" height="150" fill="#F5EAE4" />
            <rect x="64" y="22" width="84" height="92" rx="8" fill="#4A3238" />
            <circle cx="122" cy="46" r="9" fill="#FDE6B8" opacity="0.85" />
            <circle cx="88" cy="58" r="1.8" fill="#FCECEF" className="twinkle-1" />
            <line x1="106" y1="22" x2="106" y2="114" stroke="#F5EAE4" strokeWidth="2" />
            <line x1="64" y1="68" x2="148" y2="68" stroke="#F5EAE4" strokeWidth="2" />
            <polygon points="222,74 268,74 294,132 196,132" fill="#FDE6B8" opacity="0.45" />
            <path d="M226 74l8-28h22l8 28z" fill="#DF484D" />
            <line x1="245" y1="74" x2="245" y2="122" stroke="#867378" strokeWidth="3" />
            <rect x="228" y="122" width="34" height="7" rx="3.5" fill="#EE8C9B" />
            <rect
              x="172"
              y="102"
              width="36"
              height="27"
              rx="4"
              fill="#FFFFFF"
              stroke="#EE8C9B"
              strokeWidth="1.3"
            />
            <text
              x="190"
              y="119"
              textAnchor="middle"
              fontFamily="Playfair Display, serif"
              fontSize="10"
              fontWeight="600"
              fill="#DF484D"
            >
              2029
            </text>
          </svg>
        );
      case 'sealedCapsule':
        return (
          <svg viewBox="0 0 360 150" className="w-full h-36 sm:h-40 block" aria-hidden="true">
            <defs>
              <linearGradient id="finGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FCECEF" />
                <stop offset="100%" stopColor="#F8E7DC" />
              </linearGradient>
            </defs>
            <rect width="360" height="150" fill="url(#finGrad)" />
            <rect
              x="78"
              y="42"
              width="8"
              height="8"
              rx="1.5"
              transform="rotate(45 82 46)"
              fill="#DF484D"
              className="twinkle-1"
            />
            <rect
              x="276"
              y="46"
              width="9"
              height="9"
              rx="1.5"
              transform="rotate(45 280 50)"
              fill="#EE8C9B"
              className="twinkle-2"
            />
            <rect
              x="262"
              y="104"
              width="6"
              height="6"
              rx="1"
              transform="rotate(45 265 107)"
              fill="#E4A95B"
              className="twinkle-3"
            />
            <rect
              x="92"
              y="106"
              width="6"
              height="6"
              rx="1"
              transform="rotate(45 95 109)"
              fill="#EE8C9B"
              className="twinkle-2"
            />
            <g className="float-soft">
              <rect
                x="112"
                y="34"
                width="136"
                height="84"
                rx="12"
                fill="#FFFFFF"
                stroke="#DF484D"
                strokeWidth="1.6"
              />
              <path d="M115 39l65 44 65-44" fill="none" stroke="#EE8C9B" strokeWidth="1.6" />
              <circle cx="180" cy="80" r="15" fill="#DF484D" />
              <text
                x="180"
                y="83.5"
                textAnchor="middle"
                fontFamily="Playfair Display, serif"
                fontSize="9.5"
                fontWeight="700"
                fill="#FFFFFF"
              >
                30
              </text>
              <text
                x="180"
                y="108"
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="8.5"
                letterSpacing="1.6"
                fill="#867378"
              >
                2026 → 2036
              </text>
            </g>
          </svg>
        );
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-blush/25 bg-white shadow-sm hint-enter">
      <div className="relative">
        {renderArtwork()}
        <span className="absolute bottom-2.5 right-3 text-[10px] font-medium tracking-wide bg-white/85 backdrop-blur-sm text-inkMuted px-2.5 py-0.5 rounded-full border border-blush/20">
          {caption}
        </span>
      </div>
    </div>
  );
}
