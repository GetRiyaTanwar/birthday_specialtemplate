import React from "react";

/**
 * Torn-edge pastel pink gingham corner decoration (inspired by the reference scrapbook corners).
 */
export function TornGinghamCorner({ position = "top-left" }) {
  const posStyles = {
    "top-left": { top: 0, left: 0, transform: "none" },
    "top-right": { top: 0, right: 0, transform: "scaleX(-1)" },
    "bottom-left": { bottom: 0, left: 0, transform: "scaleY(-1)" },
    "bottom-right": { bottom: 0, right: 0, transform: "scale(-1, -1)" },
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 180"
      style={{
        position: "fixed",
        width: "clamp(110px, 16vw, 210px)",
        height: "auto",
        pointerEvents: "none",
        zIndex: 1,
        opacity: 0.72,
        ...posStyles[position],
      }}
    >
      <defs>
        <pattern
          id={`gingham-${position}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="24" fill="#FFF7F9" />
          <rect width="12" height="24" fill="#FFC7D8" fillOpacity="0.48" />
          <rect width="24" height="12" fill="#FFC7D8" fillOpacity="0.48" />
        </pattern>
      </defs>
      <path
        d="M0,0 L215,0 C190,26 175,38 158,62 C142,84 126,72 108,95 C88,120 75,112 52,138 C32,158 18,165 0,176 Z"
        fill={`url(#gingham-${position})`}
        stroke="#F7B2C4"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

/**
 * Hanging ribbon streamers at top corners (like the blue ribbons in reference pages 1-3).
 */
export function HangingStreamers() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 140 180"
        className="anim-float"
        style={{
          position: "fixed",
          top: 0,
          left: "clamp(8px, 3vw, 48px)",
          width: "clamp(64px, 9vw, 115px)",
          pointerEvents: "none",
          zIndex: 1,
          opacity: 0.85,
        }}
      >
        <path
          d="M20,-5 Q38,55 18,110 Q6,145 26,172"
          fill="none"
          stroke="#F4A8BF"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M20,-5 Q38,55 18,110 Q6,145 26,172"
          fill="none"
          stroke="#FFFDFB"
          strokeWidth="3"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        <path
          d="M62,-5 Q45,45 72,96 Q88,128 66,154"
          fill="none"
          stroke="#FFD6E4"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M98,-5 Q112,38 92,78"
          fill="none"
          stroke="#E4C18A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="92" cy="84" r="6" fill="#E4C18A" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 140 180"
        className="anim-float-alt"
        style={{
          position: "fixed",
          top: 0,
          right: "clamp(8px, 3vw, 48px)",
          width: "clamp(64px, 9vw, 115px)",
          pointerEvents: "none",
          zIndex: 1,
          opacity: 0.85,
          animationDelay: "1.2s",
          animationDuration: "5.2s",
        }}
      >
        <path
          d="M120,-5 Q102,55 122,110 Q134,145 114,172"
          fill="none"
          stroke="#F4A8BF"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M120,-5 Q102,55 122,110 Q134,145 114,172"
          fill="none"
          stroke="#FFFDFB"
          strokeWidth="3"
          strokeDasharray="6 8"
          strokeLinecap="round"
        />
        <path
          d="M78,-5 Q95,45 68,96 Q52,128 74,154"
          fill="none"
          stroke="#FFD6E4"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M42,-5 Q28,38 48,78"
          fill="none"
          stroke="#E4C18A"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="84" r="6" fill="#E4C18A" />
      </svg>
    </>
  );
}

/**
 * Pastel Pink & Champagne Disco Ball sticker (seen in reference pages 3 & 5).
 */
export function DiscoBall({ size = 72, style = {} }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 130"
      width={size}
      height={size * 1.3}
      className="anim-float"
      style={style}
    >
      <line x1="50" y1="0" x2="50" y2="34" stroke="#D4AF7A" strokeWidth="2.5" />
      <circle cx="50" cy="74" r="38" fill="#FFE6EE" stroke="#E88CA5" strokeWidth="2.5" />
      <ellipse cx="50" cy="74" rx="22" ry="38" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <ellipse cx="50" cy="74" rx="38" ry="15" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <line x1="14" y1="58" x2="86" y2="58" stroke="#F7B2C4" strokeWidth="1.5" />
      <line x1="14" y1="90" x2="86" y2="90" stroke="#F7B2C4" strokeWidth="1.5" />
      <circle cx="38" cy="60" r="5" fill="#FFFFFF" opacity="0.85" />
      <circle cx="62" cy="84" r="4" fill="#D4AF7A" opacity="0.7" />
      <path d="M84 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#D4AF7A" />
    </svg>
  );
}

/**
 * Champagne-gold binder clip (seen holding open the letter & journal spread in references).
 */
export function GoldBinderClip({ size = 48, style = {} }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 64"
      width={size}
      height={size * 0.8}
      style={style}
    >
      <path
        d="M28 24 C22 6, 36 2, 40 16 C44 2, 58 6, 52 24"
        fill="none"
        stroke="#C59B5F"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="14" y="24" width="52" height="28" rx="6" fill="#E4C18A" stroke="#B68B4C" strokeWidth="2.5" />
      <rect x="14" y="44" width="52" height="10" rx="4" fill="#D4AF7A" stroke="#B68B4C" strokeWidth="2" />
      <line x1="22" y1="30" x2="58" y2="30" stroke="#FFF8EB" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

/**
 * Cute Blush Floral Cluster (inspired by Letters + floral details tile).
 */
export function FloralCluster({ size = 90, style = {} }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 100"
      width={size}
      height={size * 0.83}
      style={style}
    >
      <path d="M35 75 Q55 50 85 35" fill="none" stroke="#9BB69E" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="45" cy="58" rx="12" ry="6" transform="rotate(-35 45 58)" fill="#C6DBC9" />
      <ellipse cx="72" cy="48" rx="12" ry="6" transform="rotate(25 72 48)" fill="#C6DBC9" />
      {/* Blush rose */}
      <circle cx="42" cy="42" r="16" fill="#FFC7D8" />
      <circle cx="42" cy="42" r="10" fill="#F49CB7" />
      <circle cx="42" cy="42" r="5" fill="#E17395" />
      {/* Ivory blossom */}
      <circle cx="72" cy="30" r="12" fill="#FFF7F9" stroke="#F4B2C7" strokeWidth="2" />
      <circle cx="72" cy="30" r="4.5" fill="#E4C18A" />
      {/* Baby's breath dots */}
      <circle cx="92" cy="24" r="4" fill="#FFFFFF" stroke="#F4B2C7" strokeWidth="1.5" />
      <circle cx="98" cy="38" r="3.5" fill="#FFFFFF" stroke="#F4B2C7" strokeWidth="1.5" />
      <circle cx="24" cy="58" r="4" fill="#FFFFFF" stroke="#F4B2C7" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Floating Hearts & Twinkling Stars ambient layer.
 */
export function FloatingAmbient() {
  const items = [
    { top: "14%", left: "8%", type: "heart", size: 18, delay: "0s", duration: "4.1s", anim: "anim-float" },
    { top: "24%", right: "9%", type: "star", size: 20, delay: "0.7s", duration: "3.3s", anim: "anim-twinkle" },
    { top: "52%", left: "4%", type: "star", size: 16, delay: "1.4s", duration: "4.0s", anim: "anim-twinkle" },
    { top: "68%", right: "6%", type: "heart", size: 22, delay: "0.9s", duration: "5.2s", anim: "anim-float-alt" },
    { bottom: "14%", left: "12%", type: "heart", size: 16, delay: "1.8s", duration: "4.6s", anim: "anim-float-subtle" },
    { bottom: "18%", right: "14%", type: "star", size: 18, delay: "0.4s", duration: "3.7s", anim: "anim-twinkle" },
  ];

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        overflow: "hidden",
      }}
    >
      {items.map((item, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={item.size}
          height={item.size}
          className={item.anim}
          style={{
            position: "absolute",
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
            animationDelay: item.delay,
            animationDuration: item.duration,
            opacity: 0.7,
          }}
        >
          {item.type === "heart" ? (
            <path
              d="M12 21s-7.5-4.7-9.6-9.2C.9 8.5 3.1 4.5 6.8 4.5c2.2 0 4 1.2 5.2 3 1.2-1.8 3-3 5.2-3 3.7 0 5.9 4 4.4 7.3C19.5 16.3 12 21 12 21z"
              fill="#F7A6BE"
            />
          ) : (
            <path
              d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"
              fill="#E4C18A"
            />
          )}
        </svg>
      ))}
    </div>
  );
}

/**
 * Watercolor-style White + Blush Pink Bow Birthday Cake (matching user's cake tile & Page 2).
 */
export function BirthdayCakeSVG({ candlesLit = true, onClick }) {
  const candlePositions = [110, 138, 166, 194, 222];
  const candleColors = ["#F7A6BE", "#F9D6DF", "#E4C18A", "#F49CB7", "#FFD1DF"];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        candlesLit
          ? "Birthday cake with lit candles. Click to blow out the candles!"
          : "Birthday cake with candles blown out. Click to celebrate!"
      }
      style={{
        background: "transparent",
        border: "none",
        padding: 0,
        cursor: "pointer",
        display: "inline-block",
      }}
    >
      <svg viewBox="0 0 330 270" width="310" height="254" style={{ maxWidth: "100%", height: "auto" }}>
        {/* Cake Plate */}
        <ellipse cx="165" cy="242" rx="135" ry="18" fill="#FFFDFB" stroke="#E8C7D2" strokeWidth="2.5" />
        <ellipse cx="165" cy="238" rx="115" ry="12" fill="#FFF4F7" />

        {/* Bottom Ribbon Trim */}
        <rect x="64" y="206" width="202" height="26" rx="10" fill="#F29DB6" stroke="#DC7393" strokeWidth="2" />

        {/* Cake Body */}
        <rect x="66" y="114" width="198" height="98" rx="16" fill="#FFFDFB" stroke="#F4B2C7" strokeWidth="2.5" />

        {/* Scalloped Pink Frosting Drip */}
        <path
          d="M66,118 C66,104 264,104 264,118 L264,136 Q246,154 230,136 Q214,154 198,136 Q182,154 166,136 Q150,154 134,136 Q118,154 102,136 Q86,154 66,136 Z"
          fill="#FFC7D8"
          stroke="#EE8FA9"
          strokeWidth="2"
        />

        {/* Little Hearts & Sprinkles on Cake */}
        <path d="M108 168c4-6 12-5 12 2 0 7-12 13-12 13s-12-6-12-13c0-7 8-8 12-2z" fill="#F49CB7" />
        <path d="M165 174c5-7 14-6 14 2 0 8-14 15-14 15s-14-7-14-15c0-8 9-9 14-2z" fill="#EA84A2" />
        <path d="M222 168c4-6 12-5 12 2 0 7-12 13-12 13s-12-6-12-13c0-7 8-8 12-2z" fill="#F49CB7" />
        <circle cx="136" cy="158" r="3" fill="#E4C18A" />
        <circle cx="194" cy="158" r="3" fill="#E4C18A" />
        <circle cx="92" cy="188" r="2.8" fill="#FFD1DF" />
        <circle cx="240" cy="188" r="2.8" fill="#FFD1DF" />

        {/* Satin Ribbon Bows (top & bottom, matching user's aesthetic tile!) */}
        <g transform="translate(165, 114)">
          <path d="M0,0 C-26,-22 -44,-4 -32,12 C-20,22 -6,8 0,0 Z" fill="#F7A6BE" stroke="#DC7393" strokeWidth="1.8" />
          <path d="M0,0 C26,-22 44,-4 32,12 C20,22 6,8 0,0 Z" fill="#F7A6BE" stroke="#DC7393" strokeWidth="1.8" />
          <circle cx="0" cy="0" r="7" fill="#EA84A2" stroke="#DC7393" strokeWidth="1.5" />
        </g>
        <g transform="translate(165, 224)">
          <path d="M0,0 C-24,-16 -42,-2 -30,12 C-18,20 -5,6 0,0 Z" fill="#F28FAE" stroke="#D16486" strokeWidth="1.8" />
          <path d="M0,0 C24,-16 42,-2 30,12 C18,20 5,6 0,0 Z" fill="#F28FAE" stroke="#D16486" strokeWidth="1.8" />
          <path d="M-4,4 L-16,24 L-4,20 Z" fill="#EA84A2" />
          <path d="M4,4 L16,24 L4,20 Z" fill="#EA84A2" />
          <circle cx="0" cy="0" r="7" fill="#DC7393" />
        </g>

        {/* Candles */}
        {candlePositions.map((cx, i) => (
          <g key={cx}>
            <rect
              x={cx - 5}
              y="62"
              width="10"
              height="44"
              rx="4"
              fill={candleColors[i]}
              stroke="#DC7393"
              strokeWidth="1.4"
            />
            <line x1={cx - 4} y1="74" x2={cx + 4} y2="70" stroke="#FFFDFB" strokeWidth="2" />
            <line x1={cx - 4} y1="88" x2={cx + 4} y2="84" stroke="#FFFDFB" strokeWidth="2" />
            {/* Wick */}
            <line x1={cx} y1="54" x2={cx} y2="62" stroke="#5A303C" strokeWidth="2" />

            {candlesLit ? (
              <g className="anim-flame" style={{ animationDelay: `${i * 0.11}s` }}>
                <ellipse cx={cx} cy="42" rx="8" ry="12" fill="#FFE082" opacity="0.45" />
                <path
                  d={`M${cx} 28 C${cx + 6} 38 ${cx + 6} 50 ${cx} 52 C${cx - 6} 50 ${cx - 6} 38 ${cx} 28 Z`}
                  fill="#FFB74D"
                />
                <path
                  d={`M${cx} 35 C${cx + 3} 41 ${cx + 3} 48 ${cx} 50 C${cx - 3} 48 ${cx - 3} 41 ${cx} 35 Z`}
                  fill="#FFF8E1"
                />
              </g>
            ) : (
              <g className="anim-smoke" style={{ animationDelay: `${i * 0.18}s` }}>
                <path
                  d={`M${cx} 50 Q${cx - 5} 38 ${cx + 2} 28 Q${cx + 6} 20 ${cx} 12`}
                  fill="none"
                  stroke="#C9B2BA"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            )}
          </g>
        ))}
      </svg>
    </button>
  );
}

/**
 * Cheering Party Pet Character (Puppy/Bunny in Pink Polka-Dot Party Hat).
 */
export function PartyPetSVG({ variant = "puppy", flip = false, size = 116 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 140"
      width={size}
      height={size * 1.16}
      className="anim-float"
      style={{ transform: flip ? "scaleX(-1)" : undefined }}
    >
      {/* Party Hat */}
      <polygon points="60,8 40,46 80,46" fill="#F7A6BE" stroke="#D86487" strokeWidth="2" />
      <circle cx="60" cy="8" r="6" fill="#E4C18A" />
      <circle cx="56" cy="28" r="3" fill="#FFFDFB" />
      <circle cx="67" cy="36" r="3" fill="#FFFDFB" />

      {/* Ears */}
      {variant === "bunny" ? (
        <>
          <ellipse cx="42" cy="34" rx="8" ry="20" transform="rotate(-14 42 34)" fill="#FFFDFB" stroke="#E8C7D2" strokeWidth="2" />
          <ellipse cx="78" cy="34" rx="8" ry="20" transform="rotate(14 78 34)" fill="#FFFDFB" stroke="#E8C7D2" strokeWidth="2" />
        </>
      ) : (
        <>
          <ellipse cx="32" cy="64" rx="10" ry="18" transform="rotate(18 32 64)" fill="#E7C6B6" stroke="#C59B87" strokeWidth="2" />
          <ellipse cx="88" cy="64" rx="10" ry="18" transform="rotate(-18 88 64)" fill="#E7C6B6" stroke="#C59B87" strokeWidth="2" />
        </>
      )}

      {/* Head & Body */}
      <ellipse cx="60" cy="108" rx="28" ry="26" fill={variant === "bunny" ? "#FFFDFB" : "#F6E2D7"} stroke="#D8B3A4" strokeWidth="2" />
      <circle cx="60" cy="66" r="26" fill={variant === "bunny" ? "#FFFDFB" : "#F6E2D7"} stroke="#D8B3A4" strokeWidth="2" />

      {/* Face */}
      <circle cx="50" cy="64" r="3.5" fill="#3B2229" />
      <circle cx="70" cy="64" r="3.5" fill="#3B2229" />
      <circle cx="51" cy="62.5" r="1.2" fill="#FFFFFF" />
      <circle cx="71" cy="62.5" r="1.2" fill="#FFFFFF" />
      <ellipse cx="44" cy="72" rx="5" ry="3" fill="#FFB3C6" opacity="0.7" />
      <ellipse cx="76" cy="72" rx="5" ry="3" fill="#FFB3C6" opacity="0.7" />
      <ellipse cx="60" cy="70" rx="4" ry="3" fill="#D86487" />
      <path d="M55 75 Q60 80 65 75" fill="none" stroke="#3B2229" strokeWidth="2" strokeLinecap="round" />

      {/* Mini Cupcake */}
      <rect x="78" y="92" width="22" height="16" rx="4" fill="#FFD1DF" stroke="#D86487" strokeWidth="1.5" />
      <path d="M76,92 C76,80 102,80 102,92 Z" fill="#FFFDFB" stroke="#F4A8BF" strokeWidth="1.5" />
      <circle cx="89" cy="80" r="3" fill="#D86487" />
    </svg>
  );
}

/**
 * Customized Kawaii Birthday Kitten Sticker Collection (Page 3 YES/NO + Page 4 Gift 1).
 * moods: "gift" | "happy" | "sad-1" | "sad-2" | "sad-3" | "sad" | "bouquet"
 */
export function CuteKittenSVG({ mood = "gift", size = 230 }) {
  const stickerMap = {
    gift: {
      src: "/assets/images/kitten-sticker-happy.png",
      alt: "Cute white and beige birthday kitten wearing a party hat and pink bow tie with pastel balloons",
    },
    happy: {
      src: "/assets/images/kitten-sticker-happy.png",
      alt: "Cute white and beige birthday kitten celebrating with party blower and pastel balloons",
    },
    "sad-1": {
      src: "/assets/images/kitten-sticker-sad-1.png",
      alt: "Cute birthday kitten looking disappointed and pouty with worried eyebrows",
    },
    "sad-2": {
      src: "/assets/images/kitten-sticker-sad-2.png",
      alt: "Cute birthday kitten pleading with big glossy teary eyes and paws together",
    },
    "sad-3": {
      src: "/assets/images/kitten-sticker-sad-3.png",
      alt: "Cute birthday kitten sitting slumped with droopy ears and cartoon tears",
    },
    sad: {
      src: "/assets/images/kitten-sticker-sad-3.png",
      alt: "Cute birthday kitten looking sad with teary eyes",
    },
    bouquet: {
      src: "/assets/images/kitten-sticker-gift.png",
      alt: "Cute birthday kitten in a pink polka-dot party hat hugging a wrapped pink gift with heart balloons",
    },
  };

  const chosen = stickerMap[mood] || stickerMap.gift;

  return (
    <img
      src={chosen.src}
      alt={chosen.alt}
      style={{
        width: `${size}px`,
        maxWidth: "82vw",
        height: "auto",
        display: "block",
        objectFit: "contain",
        background: "transparent",
        filter: "drop-shadow(0 8px 16px rgba(154, 86, 108, 0.18))",
      }}
    />
  );
}

