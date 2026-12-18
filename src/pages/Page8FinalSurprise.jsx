import React, { useState } from "react";
import { motion } from "framer-motion";
import { Gift, Heart, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { FloralCluster } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";
import { fireBirthdayConfetti } from "../utils/confettiBurst";

export default function Page8FinalSurprise({ onNext, reducedMotion }) {
  const { finalSurprise } = birthdayContent;
  const [unwrapped, setUnwrapped] = useState(false);

  const handleUnwrap = () => {
    if (unwrapped) return;
    setUnwrapped(true);
    soundManager.playSfx("giftOpen");
    setTimeout(() => soundManager.playSfx("celebration"), 180);
    fireBirthdayConfetti({ reducedMotion, intensity: "big" });
  };

  return (
    <motion.section
      aria-labelledby="page8-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "18px",
      }}
    >
      <h1
        id="page8-heading"
        className="font-script"
        style={{ margin: 0, fontSize: "clamp(2.3rem, 5vw, 3.45rem)", color: "var(--ink-dark)" }}
      >
        {finalSurprise.heading}
      </h1>

      <p
        className="font-serif"
        style={{
          margin: 0,
          fontSize: "clamp(1.1rem, 2.2vw, 1.32rem)",
          fontStyle: "italic",
          color: "var(--ink-muted)",
          maxWidth: "520px",
        }}
      >
        {finalSurprise.subtitle}
      </p>

      {!unwrapped ? (
        <motion.button
          type="button"
          onClick={handleUnwrap}
          whileHover={reducedMotion ? undefined : { scale: 1.05, rotate: -1 }}
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          aria-label="Open the extra special surprise gift box"
          style={{
            background: "transparent",
            border: "none",
            padding: "16px",
            cursor: "pointer",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
          }}
        >
          {/* Glowing Halo behind Gift Box */}
          <div
            aria-hidden="true"
            style={{
              position: "relative",
              padding: "24px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255, 209, 223, 0.55) 0%, rgba(255, 253, 251, 0) 72%)",
            }}
          >
            <svg viewBox="0 0 220 220" width="210" height="210" aria-hidden="true">
              {/* Sparkling Stars */}
              <path d="M36 52l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#E4C18A" className="anim-twinkle" />
              <path d="M184 44l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#E4C18A" className="anim-twinkle" />
              <path d="M190 144l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#F49CB7" className="anim-twinkle" />

              {/* Box Body */}
              <rect x="44" y="88" width="132" height="104" rx="14" fill="#FFFDFB" stroke="#E88CA5" strokeWidth="3" />
              <rect x="98" y="88" width="24" height="104" fill="#F7A6BE" />
              <rect x="44" y="128" width="132" height="22" fill="#FFE1EA" />

              {/* Box Lid */}
              <rect x="34" y="64" width="152" height="32" rx="10" fill="#FFE4EC" stroke="#D86487" strokeWidth="3" />
              <rect x="98" y="64" width="24" height="32" fill="#EA84A2" />

              {/* Big Satin Bow */}
              <path d="M110,64 C76,24 52,44 74,64 C88,74 104,68 110,64 Z" fill="#F7A6BE" stroke="#D86487" strokeWidth="2.5" />
              <path d="M110,64 C144,24 168,44 146,64 C132,74 116,68 110,64 Z" fill="#F7A6BE" stroke="#D86487" strokeWidth="2.5" />
              <circle cx="110" cy="64" r="11" fill="#EA84A2" stroke="#D86487" strokeWidth="2.5" />

              {/* Glowing Heart */}
              <path
                d="M110 130c6-9 18-7 18 3 0 11-18 20-18 20s-18-9-18-20c0-10 12-12 18-3z"
                fill="#D86487"
                stroke="#FFFDFB"
                strokeWidth="2"
              />
            </svg>
          </div>

          <span className="btn-blush anim-pulse-cta">
            <Gift size={18} aria-hidden="true" />
            <span>{finalSurprise.closedBoxLabel}</span>
          </span>
        </motion.button>
      ) : (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="paper-card"
          style={{
            padding: "28px 24px",
            maxWidth: "560px",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            position: "relative",
            background: "linear-gradient(180deg, #FFFFFF 0%, #FFF4F7 100%)",
          }}
        >
          <FloralCluster size={78} style={{ position: "absolute", top: "-18px", left: "-16px" }} />
          <FloralCluster
            size={78}
            style={{ position: "absolute", top: "-18px", right: "-16px", transform: "scaleX(-1)" }}
          />

          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--dusty-rose)" }}>
            <Heart size={22} fill="#EA84A2" color="#D86487" aria-hidden="true" />
            <span style={{ fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.06em" }}>
              UNWRAPPED!
            </span>
            <Heart size={22} fill="#EA84A2" color="#D86487" aria-hidden="true" />
          </div>

          <h2
            className="font-script"
            style={{ margin: 0, fontSize: "clamp(1.9rem, 4vw, 2.55rem)", color: "var(--ink-dark)" }}
          >
            {finalSurprise.revealHeading}
          </h2>

          <div className="frame-gold" style={{ width: "min(290px, 78vw)" }}>
            <img
              src={finalSurprise.revealPhoto.src}
              alt={finalSurprise.revealPhoto.caption}
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                objectFit: "cover",
                borderRadius: "8px",
                display: "block",
              }}
            />
            <p className="font-hand" style={{ margin: "10px 0 2px", fontSize: "1.2rem", color: "var(--ink-dark)" }}>
              {finalSurprise.revealPhoto.caption}
            </p>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: "1.02rem",
              lineHeight: 1.65,
              color: "var(--ink-dark)",
              maxWidth: "460px",
              padding: "12px 16px",
              borderRadius: "12px",
              background: "rgba(255, 225, 234, 0.32)",
              border: "1px dashed var(--pink-300)",
            }}
          >
            {finalSurprise.revealMessage}
          </p>

          <button
            type="button"
            className="btn-blush"
            onClick={() => {
              soundManager.playSfx("click");
              onNext();
            }}
          >
            <Sparkles size={17} aria-hidden="true" />
            <span>{finalSurprise.continueLabel}</span>
          </button>
        </motion.div>
      )}
    </motion.section>
  );
}

