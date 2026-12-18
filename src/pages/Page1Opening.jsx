import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { FloralCluster } from "../components/ScrapbookDecor";

const LETTER_PALETTE = [
  { bg: "#FFFDFB", color: "#D86487", rot: -4 },
  { bg: "#FFE4EC", color: "#3B2229", rot: 3 },
  { bg: "#FAD4E0", color: "#8E3A54", rot: -2 },
  { bg: "#FFFFFF", color: "#C75B7A", rot: 4 },
  { bg: "#F6E7CB", color: "#5A303C", rot: -3 },
  { bg: "#FFE1EA", color: "#B8476A", rot: 2 },
];

export default function Page1Opening({ onStart, reducedMotion }) {
  const { opening } = birthdayContent;
  const [openingAnim, setOpeningAnim] = useState(false);

  const words = opening.collageLetters.split(" ");

  const handleOpen = () => {
    setOpeningAnim(true);
    setTimeout(() => {
      onStart();
    }, reducedMotion ? 120 : 480);
  };

  return (
    <motion.section
      aria-labelledby="page1-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={
        openingAnim && !reducedMotion
          ? { opacity: 0, scale: 1.04 }
          : { opacity: 1, y: 0, scale: 1 }
      }
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "clamp(24px, 4vw, 52px)",
        alignItems: "center",
        padding: "12px 0",
      }}
    >
      {/* Left: Layered Polaroid + Scrapbook Photo Frame */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <motion.div
          className="frame-hero-scrapbook"
          whileHover={reducedMotion ? undefined : { rotate: -1, scale: 1.015 }}
          style={{
            width: "min(360px, 86vw)",
            transform: "rotate(-2.2deg)",
            position: "relative",
          }}
        >
          {/* Two Pink Gingham Washi Tape Strips near Upper Corners */}
          <div
            aria-hidden="true"
            className="washi-tape-gingham"
            style={{ top: "24px", left: "-16px", transform: "rotate(-38deg)" }}
          />
          <div
            aria-hidden="true"
            className="washi-tape-gingham"
            style={{ top: "26px", right: "-16px", transform: "rotate(36deg)" }}
          />

          {/* Top-left Star Sticker */}
          <div
            aria-hidden="true"
            className="anim-twinkle"
            style={{
              position: "absolute",
              top: "-22px",
              left: "-20px",
              width: "48px",
              height: "48px",
              animationDuration: "3.8s",
              pointerEvents: "none",
              zIndex: 4,
            }}
          >
            <img
              src="/assets/images/star-sticker.png"
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
                background: "transparent",
                filter: "drop-shadow(0 4px 10px rgba(154, 86, 108, 0.22))",
              }}
            />
          </div>

          {/* Cutout Name Tag Sticker */}
          <div
            style={{
              position: "absolute",
              top: "-14px",
              right: "10px",
              background: "#FFFDFB",
              border: "2px solid #EA84A2",
              borderRadius: "8px",
              padding: "4px 14px",
              fontFamily: "var(--font-hand)",
              fontSize: "1.25rem",
              fontWeight: 700,
              color: "#3B2229",
              transform: "rotate(6deg)",
              boxShadow: "0 5px 12px rgba(216, 100, 135, 0.2)",
              zIndex: 4,
            }}
          >
            {opening.heroPhoto.stickerLabel} 🫶🏻
          </div>

          {/* Inner Polaroid Card with White Border & Delicate Paper Texture */}
          <div className="hero-polaroid-card">
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "3px",
                overflow: "hidden",
                border: "1px solid rgba(232, 140, 165, 0.25)",
                boxShadow: "inset 0 0 8px rgba(59, 34, 41, 0.08)",
                aspectRatio: "4 / 5",
              }}
            >
              <img
                src={opening.heroPhoto.src}
                alt={opening.heroPhoto.alt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: opening.heroPhoto.objectPosition || "center",
                  filter: "brightness(1.12) contrast(1.04) saturate(1.03)",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Retro Pink Camera Sticker Bottom Right */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "-22px",
              right: "-18px",
              transform: "rotate(-10deg)",
              pointerEvents: "none",
              zIndex: 4,
            }}
          >
            <div
              className="anim-float-alt"
              style={{
                width: "66px",
                height: "66px",
                animationDelay: "0.6s",
                animationDuration: "4.9s",
              }}
            >
              <img
                src="/assets/images/camera-sticker.png"
                alt=""
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                  background: "transparent",
                  filter: "drop-shadow(0 6px 12px rgba(154, 86, 108, 0.24))",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right: Ransom-Note Collage HAPPY BIRTHDAY + Welcome Invitation */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "18px",
          position: "relative",
        }}
      >
        <div className="anim-float-subtle" style={{ marginBottom: "-8px", animationDuration: "5.4s" }}>
          <FloralCluster size={86} />
        </div>

        {/* Cutout Collage Heading */}
        <div
          aria-label={opening.collageLetters}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          {words.map((word, wIdx) => (
            <div key={wIdx} className="cutout-word">
              {word.split("").map((ch, cIdx) => {
                const style = LETTER_PALETTE[(wIdx * 5 + cIdx) % LETTER_PALETTE.length];
                return (
                  <span
                    key={cIdx}
                    className="cutout-letter"
                    style={{
                      backgroundColor: style.bg,
                      color: style.color,
                      transform: `rotate(${style.rot}deg)`,
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <h1
          id="page1-heading"
          className="font-script"
          style={{
            margin: "6px 0 0",
            fontSize: "clamp(1.95rem, 3.9vw, 2.7rem)",
            lineHeight: 1.18,
            maxWidth: "470px",
            textWrap: "balance",
            color: "var(--ink-dark)",
          }}
        >
          {opening.heading}
        </h1>

        <p
          className="font-serif"
          style={{
            margin: 0,
            fontSize: "clamp(1.15rem, 2.2vw, 1.4rem)",
            fontStyle: "italic",
            color: "var(--ink-muted)",
            maxWidth: "430px",
          }}
        >
          {opening.subtitle}
        </p>

        <div style={{ marginTop: "8px" }}>
          <button
            type="button"
            className="btn-blush anim-pulse-cta"
            onClick={handleOpen}
            style={{ fontSize: "1.06rem", padding: "14px 32px" }}
          >
            <Sparkles size={19} aria-hidden="true" />
            <span>{opening.ctaLabel}</span>
            <Heart size={18} fill="#FFFFFF" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.section>
  );
}

