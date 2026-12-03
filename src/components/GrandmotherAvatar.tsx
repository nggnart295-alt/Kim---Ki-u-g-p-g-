import React from 'react';

interface GrandmotherAvatarProps {
  isSpeaking?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Hand-crafted warm portrait of a 65-70 year old Vietnamese grandmother ("Bà"):
 * silver-grey neat hair bun with wooden hairpin, gentle smiling face,
 * traditional muted plum-brown áo dài with ivory stand collar.
 */
export const GrandmotherAvatar: React.FC<GrandmotherAvatarProps> = ({
  isSpeaking = false,
  size = 'md',
}) => {
  const dims = size === 'sm' ? 'w-12 h-12' : 'w-20 h-20';

  return (
    <div className={`relative shrink-0 ${dims}`}>
      {isSpeaking && (
        <span
          aria-hidden="true"
          className="absolute -inset-1 rounded-full border-2 border-[#a87230]/55 animate-ping"
          style={{ animationDuration: '2.2s' }}
        />
      )}
      <div
        className={`relative w-full h-full rounded-full overflow-hidden border-2 transition-colors duration-300 shadow-sm ${
          isSpeaking ? 'border-[#8f5828]' : 'border-[#ccb899]'
        } bg-gradient-to-b from-[#f9f3e8] to-[#ebd9be]`}
      >
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full"
          role="img"
          aria-label="Chân dung người bà đồng hành"
        >
          <defs>
            <linearGradient id="baBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbf6ed" />
              <stop offset="100%" stopColor="#ead8bd" />
            </linearGradient>
            <linearGradient id="baAoDai" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6c4557" />
              <stop offset="55%" stopColor="#583647" />
              <stop offset="100%" stopColor="#482a39" />
            </linearGradient>
            <linearGradient id="baHair" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d8d4ce" />
              <stop offset="50%" stopColor="#b5afa8" />
              <stop offset="100%" stopColor="#8d8780" />
            </linearGradient>
            <linearGradient id="baSkin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5d9c3" />
              <stop offset="100%" stopColor="#e8c1a3" />
            </linearGradient>
          </defs>

          <rect width="120" height="120" fill="url(#baBg)" />

          {/* Subtle blossom branch behind portrait */}
          <path
            d="M8 28 Q26 20 40 26"
            stroke="#9d7b60"
            strokeWidth="1.4"
            fill="none"
            opacity="0.45"
          />
          <circle cx="17" cy="23" r="3" fill="#e9b2b8" opacity="0.65" />
          <circle cx="28" cy="19" r="2.4" fill="#f3cad0" opacity="0.65" />

          {/* Neat silver bun at back/crown */}
          <ellipse cx="60" cy="25" rx="16" ry="12" fill="url(#baHair)" />
          <path
            d="M46 25 Q60 19 74 25"
            stroke="#9a938b"
            strokeWidth="1.2"
            fill="none"
          />
          {/* Wooden hairpin with tiny jade bead */}
          <line
            x1="40"
            y1="20"
            x2="82"
            y2="29"
            stroke="#6e4427"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="82" cy="29" r="2.8" fill="#6f937a" />

          {/* Traditional muted plum-brown Áo Dài shoulders */}
          <path
            d="M16 120 C18 93 34 83 60 83 C86 83 102 93 104 120 Z"
            fill="url(#baAoDai)"
          />
          {/* Diagonal flap line & subtle gold flower clasp */}
          <path
            d="M62 88 Q74 98 76 120"
            stroke="#422433"
            strokeWidth="1.4"
            fill="none"
          />
          <circle cx="71" cy="100" r="1.9" fill="#d8b982" />
          <circle cx="74" cy="109" r="1.7" fill="#d8b982" />

          {/* Traditional stand collar */}
          <path
            d="M46 80 L48 90 Q60 93 72 90 L74 80 Q60 85 46 80 Z"
            fill="#523141"
            stroke="#e3cfb0"
            strokeWidth="1"
          />

          {/* Neck */}
          <path d="M52 72 L52 84 Q60 88 68 84 L68 72 Z" fill="url(#baSkin)" />

          {/* Hair framing temples */}
          <path
            d="M36 53 C35 34 45 25 60 25 C75 25 85 34 84 53 C81 40 72 35 60 35 C48 35 39 40 36 53 Z"
            fill="url(#baHair)"
          />

          {/* Ears & small pearl earrings */}
          <ellipse cx="37.5" cy="56" rx="3.4" ry="5.5" fill="#ebc5a8" />
          <ellipse cx="82.5" cy="56" rx="3.4" ry="5.5" fill="#ebc5a8" />
          <circle cx="37.5" cy="61.5" r="1.8" fill="#f7f2e7" stroke="#b69f7b" strokeWidth="0.6" />
          <circle cx="82.5" cy="61.5" r="1.8" fill="#f7f2e7" stroke="#b69f7b" strokeWidth="0.6" />

          {/* Face */}
          <path
            d="M39 50 C39 36 48 31 60 31 C72 31 81 36 81 50 C81 66 72 78 60 79 C48 78 39 66 39 50 Z"
            fill="url(#baSkin)"
          />

          {/* Silver parting & soft hairline strands */}
          <path
            d="M39 49 C40 37 49 32 60 33 C51 35 45 41 42 50 Z"
            fill="#d2cdc6"
          />
          <path
            d="M81 49 C80 37 71 32 60 33 C69 35 75 41 78 50 Z"
            fill="#c7c1ba"
          />

          {/* Soft silver-grey eyebrows */}
          <path
            d="M46 47 Q51 44.5 55.5 46.5"
            stroke="#837c75"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M64.5 46.5 Q69 44.5 74 47"
            stroke="#837c75"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Kind smiling eyes & gentle crow's-feet lines */}
          <path
            d="M46.5 53 Q51 50.5 55 53"
            stroke="#44281d"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M65 53 Q69 50.5 73.5 53"
            stroke="#44281d"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M44 53.5 L42 54.5" stroke="#c89b7e" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M76 53.5 L78 54.5" stroke="#c89b7e" strokeWidth="0.9" strokeLinecap="round" />

          {/* Warm rosy cheeks */}
          <ellipse cx="46.5" cy="59.5" rx="4.2" ry="2.4" fill="#df9188" opacity="0.32" />
          <ellipse cx="73.5" cy="59.5" rx="4.2" ry="2.4" fill="#df9188" opacity="0.32" />

          {/* Gentle nose */}
          <path
            d="M60 51 Q61 57 59.5 60.5 Q61 61.5 62.2 60.3"
            stroke="#bc8b6c"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Warm kind smile */}
          {isSpeaking ? (
            <path
              d="M53.5 66.5 Q60 72.5 66.5 66.5 Q60 65.5 53.5 66.5 Z"
              fill="#b86b64"
              stroke="#7e433d"
              strokeWidth="1"
            />
          ) : (
            <path
              d="M53.5 66.5 Q60 71 66.5 66.5"
              stroke="#8c4d46"
              strokeWidth="1.7"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </svg>
      </div>
    </div>
  );
};
