import type { CharacterDesign } from '../../types/race';

interface DuckCharacterProps {
  design: CharacterDesign;
  size?: number;
  bobOffset?: number;
  className?: string;
}

export function DuckCharacter({ design, size = 48, bobOffset = 0, className }: DuckCharacterProps) {
  const s = size / 48;

  return (
    <svg
      className={className}
      width={size}
      height={size * 0.85}
      viewBox="0 0 48 41"
      style={{ transform: `translateY(${bobOffset}px)` }}
      aria-hidden
    >
      <defs>
        {design.pattern === 'gradient' && (
          <linearGradient id={`g-${design.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={design.baseColor} />
            <stop offset="100%" stopColor={design.wingColor} />
          </linearGradient>
        )}
      </defs>

      {/* Body */}
      <ellipse
        cx="24"
        cy="26"
        rx="18"
        ry="13"
        fill={design.pattern === 'gradient' ? `url(#g-${design.id})` : design.baseColor}
        stroke={design.outline}
        strokeWidth="1.5"
      />

      {design.pattern === 'stripes' && (
        <>
          <line x1="12" y1="22" x2="12" y2="34" stroke={design.outline} strokeWidth="1" opacity="0.25" />
          <line x1="18" y1="20" x2="18" y2="36" stroke={design.outline} strokeWidth="1" opacity="0.25" />
          <line x1="24" y1="19" x2="24" y2="37" stroke={design.outline} strokeWidth="1" opacity="0.25" />
          <line x1="30" y1="20" x2="30" y2="36" stroke={design.outline} strokeWidth="1" opacity="0.25" />
          <line x1="36" y1="22" x2="36" y2="34" stroke={design.outline} strokeWidth="1" opacity="0.25" />
        </>
      )}

      {design.pattern === 'spots' && (
        <>
          <circle cx="16" cy="26" r="2" fill={design.outline} opacity="0.2" />
          <circle cx="28" cy="30" r="1.5" fill={design.outline} opacity="0.2" />
          <circle cx="34" cy="24" r="2" fill={design.outline} opacity="0.2" />
          <circle cx="22" cy="22" r="1.2" fill={design.outline} opacity="0.2" />
        </>
      )}

      {design.pattern === 'checkered' && (
        <>
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) =>
              (row + col) % 2 === 0 ? (
                <rect
                  key={`${row}-${col}`}
                  x={12 + col * 5}
                  y={18 + row * 5}
                  width="5"
                  height="5"
                  fill={design.outline}
                  opacity="0.12"
                />
              ) : null,
            ),
          )}
        </>
      )}

      {/* Wing */}
      <ellipse cx="30" cy="28" rx="7" ry="5" fill={design.wingColor} stroke={design.outline} strokeWidth="1" />

      {/* Head */}
      <circle cx="24" cy="14" r="11" fill={design.baseColor} stroke={design.outline} strokeWidth="1.5" />

      {/* Beak */}
      <path
        d="M 24 16 L 32 18 L 24 20 Z"
        fill={design.beakColor}
        stroke={design.outline}
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      {renderEyes(design)}

      {/* Decoration */}
      {design.decoration === 'blush' && (
        <>
          <ellipse cx="17" cy="16" rx="2.5" ry="1.5" fill="#FF8FAB" opacity="0.5" />
          <ellipse cx="31" cy="16" rx="2.5" ry="1.5" fill="#FF8FAB" opacity="0.5" />
        </>
      )}
      {design.decoration === 'freckles' && (
        <>
          <circle cx="19" cy="17" r="0.8" fill={design.outline} opacity="0.35" />
          <circle cx="29" cy="17" r="0.8" fill={design.outline} opacity="0.35" />
        </>
      )}
      {design.decoration === 'heart' && (
        <text x="36" y="10" fontSize="8" fill="#FF6B8A">
          ♥
        </text>
      )}
      {design.decoration === 'star' && (
        <text x="8" y="10" fontSize="8" fill="#FFD166">
          ★
        </text>
      )}
      {design.decoration === 'sparkle' && (
        <text x="35" y="8" fontSize="7" fill="#A8D8FF">
          ✦
        </text>
      )}

      {/* Accessories */}
      {renderAccessory(design, s)}
    </svg>
  );
}

function renderEyes(design: CharacterDesign) {
  const stroke = design.outline;
  switch (design.eyeStyle) {
    case 'wink':
      return (
        <>
          <circle cx="19" cy="13" r="2.2" fill="#1a1a1a" />
          <circle cx="20" cy="12.2" r="0.7" fill="#fff" />
          <path d="M 27 13 Q 29 11 31 13" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'happy':
      return (
        <>
          <path d="M 16 13 Q 19 16 22 13" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 26 13 Q 29 16 32 13" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'angry':
      return (
        <>
          <circle cx="19" cy="14" r="2" fill="#1a1a1a" />
          <circle cx="29" cy="14" r="2" fill="#1a1a1a" />
          <line x1="15" y1="10" x2="22" y2="11" stroke={stroke} strokeWidth="1.2" />
          <line x1="33" y1="10" x2="26" y2="11" stroke={stroke} strokeWidth="1.2" />
        </>
      );
    case 'sleepy':
      return (
        <>
          <line x1="16" y1="14" x2="22" y2="14" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="26" y1="14" x2="32" y2="14" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </>
      );
    case 'star':
      return (
        <>
          <text x="16" y="15" fontSize="7" fill="#FFD166">
            ★
          </text>
          <text x="26" y="15" fontSize="7" fill="#FFD166">
            ★
          </text>
        </>
      );
    default:
      return (
        <>
          <circle cx="19" cy="13" r="2.2" fill="#1a1a1a" />
          <circle cx="20" cy="12.2" r="0.7" fill="#fff" />
          <circle cx="29" cy="13" r="2.2" fill="#1a1a1a" />
          <circle cx="30" cy="12.2" r="0.7" fill="#fff" />
        </>
      );
  }
}

function renderAccessory(design: CharacterDesign, _s: number) {
  switch (design.accessory) {
    case 'glasses':
      return (
        <>
          <circle cx="19" cy="13" r="4" fill="none" stroke="#333" strokeWidth="1.2" />
          <circle cx="29" cy="13" r="4" fill="none" stroke="#333" strokeWidth="1.2" />
          <line x1="23" y1="13" x2="25" y2="13" stroke="#333" strokeWidth="1.2" />
        </>
      );
    case 'sunglasses':
      return (
        <rect x="14" y="10" width="20" height="6" rx="2" fill="#1a1a1a" opacity="0.85" />
      );
    case 'cap':
      return (
        <>
          <ellipse cx="24" cy="6" rx="12" ry="3" fill="#4A90D9" />
          <rect x="14" y="4" width="20" height="4" rx="1" fill="#3A7BC8" />
        </>
      );
    case 'crown':
      return (
        <path
          d="M 14 8 L 17 4 L 20 8 L 24 3 L 28 8 L 31 4 L 34 8 L 34 10 L 14 10 Z"
          fill="#FFD166"
          stroke="#C9A227"
          strokeWidth="0.8"
        />
      );
    case 'bow':
      return (
        <>
          <ellipse cx="34" cy="8" rx="4" ry="3" fill="#FF6B8A" />
          <circle cx="34" cy="8" r="1.5" fill="#E84A6F" />
        </>
      );
    case 'party-hat':
      return (
        <polygon points="24,2 18,12 30,12" fill="#FF6B6B" stroke="#E84A4A" strokeWidth="0.8" />
      );
    case 'scarf':
      return (
        <>
          <path d="M 10 22 Q 24 26 38 22" fill="none" stroke="#E84A4A" strokeWidth="4" strokeLinecap="round" />
          <rect x="32" y="24" width="5" height="8" rx="1" fill="#E84A4A" />
        </>
      );
    case 'chain':
      return (
        <ellipse cx="24" cy="22" rx="8" ry="2" fill="none" stroke="#AAA" strokeWidth="1.5" strokeDasharray="2 2" />
      );
    case 'headphones':
      return (
        <>
          <path d="M 12 12 Q 12 4 24 4 Q 36 4 36 12" fill="none" stroke="#333" strokeWidth="2" />
          <rect x="8" y="10" width="6" height="10" rx="2" fill="#555" />
          <rect x="34" y="10" width="6" height="10" rx="2" fill="#555" />
        </>
      );
    case 'punk-mohawk':
      return (
        <path d="M 20 6 L 24 0 L 28 6 L 26 8 L 22 8 Z" fill="#FF00AA" stroke="#AA0077" strokeWidth="0.5" />
      );
    case 'cyber-visor':
      return (
        <rect x="13" y="10" width="22" height="5" rx="1" fill="#00F0FF" opacity="0.7" stroke="#00A8CC" strokeWidth="0.8" />
      );
    case 'raver-headband':
      return <rect x="12" y="7" width="24" height="3" rx="1" fill="#FF00FF" opacity="0.8" />;
    case 'mustache':
      return (
        <path
          d="M 18 20 Q 24 23 30 20"
          fill="none"
          stroke={design.outline}
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    case 'flower':
      return (
        <>
          <circle cx="36" cy="6" r="3" fill="#FF8FAB" />
          <circle cx="34" cy="5" r="1.5" fill="#FFB6C8" />
          <circle cx="38" cy="5" r="1.5" fill="#FFB6C8" />
        </>
      );
    default:
      return null;
  }
}
