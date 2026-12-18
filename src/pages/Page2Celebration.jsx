import React, { useState } from "react";
import { motion } from "framer-motion";
import { Flame, RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { BirthdayCakeSVG } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";
import { fireBirthdayConfetti } from "../utils/confettiBurst";

export default function Page2Celebration({ onNext, reducedMotion }) {
  const { celebration } = birthdayContent;
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishText, setWishText] = useState("");
  const [wishSaved, setWishSaved] = useState(false);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    soundManager.playSfx("confetti");
    setTimeout(() => soundManager.playSfx("celebration"), 180);
    fireBirthdayConfetti({ reducedMotion, intensity: "big" });
  };

  const handleRelight = () => {
    soundManager.playSfx("pop");
    setCandlesLit(true);
  };

  return (
    <motion.section
      aria-labelledby="page2-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        position: "relative",
      }}
    >
      {/* Floating Pastel Balloons */}
      <div
        aria-hidden="true"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "clamp(18px, 6vw, 70px)",
          marginBottom: "-8px",
        }}
      >
        {["#FFD1DF", "#FFFDFB", "#F7A6BE", "#F6E7CB"].map((color, idx) => (
          <svg
            key={idx}
            viewBox="0 0 40 65"
            width="36"
            height="58"
            className="anim-float"
            style={{ animationDelay: `${idx * 0.45}s` }}
          >
            <ellipse cx="20" cy="22" rx="15" ry="19" fill={color} stroke="#E88CA5" strokeWidth="1.5" />
            <path d="M20 41 Q17 52 22 63" fill="none" stroke="#D4AF7A" strokeWidth="1.4" />
          </svg>
        ))}
      </div>

      <p
        style={{
          margin: 0,
          padding: "5px 16px",
          borderRadius: "999px",
          background: "var(--pink-100)",
          border: "1px solid var(--pink-300)",
          fontSize: "0.85rem",
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: "var(--dusty-rose)",
        }}
      >
        {celebration.greetingTitle}
      </p>

      <h1
        id="page2-heading"
        className="font-script"
        aria-live="polite"
        style={{
          margin: 0,
          fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
          color: "var(--ink-dark)",
          lineHeight: 1.15,
        }}
      >
        {candlesLit ? celebration.blowHeading : celebration.afterBlowHeading}
      </h1>

      <p
        className="font-serif"
        style={{
          margin: 0,
          fontSize: "clamp(1.1rem, 2.2vw, 1.35rem)",
          fontStyle: "italic",
          color: "var(--ink-muted)",
          maxWidth: "560px",
        }}
      >
        {celebration.subtitle}
      </p>

      {/* Cake flanked by Cheering Party Pets (matching Reference Image 2 & 3) */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: "clamp(6px, 2.5vw, 28px)",
          margin: "8px 0",
          flexWrap: "wrap",
        }}
      >
        <div className="party-pet-flank">
          <div className="anim-float" style={{ animationDuration: "4.4s" }}>
            <img
              src="/assets/images/celebration-bunny.png"
              alt="Cute grey and white birthday bunny holding a small frosted cake"
              style={{
                height: "162px",
                width: "auto",
                display: "block",
                transform: "rotate(3deg)",
                filter: "drop-shadow(0 6px 12px rgba(154, 86, 108, 0.16))",
              }}
            />
          </div>
        </div>

        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.03 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
        >
          <BirthdayCakeSVG candlesLit={candlesLit} onClick={handleBlowCandles} />
        </motion.div>

        <div className="party-pet-flank">
          <div className="anim-float-alt" style={{ animationDelay: "0.7s", animationDuration: "4.8s" }}>
            <img
              src="/assets/images/celebration-kitten.png"
              alt="Cute white birthday kitten in a striped party hat with a pink frosted cake"
              style={{
                height: "154px",
                width: "auto",
                display: "block",
                transform: "scaleX(-1) rotate(3deg)",
                filter: "drop-shadow(0 6px 12px rgba(154, 86, 108, 0.16))",
              }}
            />
          </div>
        </div>
      </div>

      {/* Make a Wish Optional Input */}
      {candlesLit ? (
        <div
          className="paper-card"
          style={{
            padding: "14px 18px",
            width: "min(460px, 100%)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <label
            htmlFor="birthday-wish-input"
            className="font-hand"
            style={{ fontSize: "1.25rem", color: "var(--ink-dark)", fontWeight: 700 }}
          >
            Make a secret wish before blowing out the candles ✨
          </label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <input
              id="birthday-wish-input"
              type="text"
              value={wishText}
              onChange={(e) => {
                setWishText(e.target.value);
                setWishSaved(false);
              }}
              placeholder={celebration.wishInputPlaceholder}
              style={{
                flex: 1,
                minWidth: "180px",
                padding: "10px 14px",
                borderRadius: "999px",
                border: "1.5px solid var(--pink-200)",
                background: "var(--bg-cream)",
                fontFamily: "var(--font-body)",
                fontSize: "0.95rem",
                color: "var(--ink-dark)",
              }}
            />
            {wishText.trim() && (
              <button
                type="button"
                className="btn-ivory"
                onClick={() => {
                  soundManager.playSfx("pop");
                  setWishSaved(true);
                }}
              >
                {wishSaved ? "Wish Tucked In ♡" : "Lock Wish ♡"}
              </button>
            )}
          </div>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--ink-soft)" }}>
            {celebration.clickHint}
          </p>
        </div>
      ) : (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="paper-card"
          style={{
            padding: "20px 24px",
            width: "min(560px, 100%)",
            background: "linear-gradient(180deg, #FFFFFF 0%, #FFF3F7 100%)",
          }}
        >
          <p
            className="font-hand"
            style={{
              margin: "0 0 8px",
              fontSize: "1.45rem",
              color: "var(--dusty-rose)",
              fontWeight: 700,
            }}
          >
            {wishText.trim()
              ? `Your wish "${wishText.trim()}" is officially sent to the universe ✨`
              : "Make a wish! It's already on its way to coming true ✨"}
          </p>
          <p style={{ margin: 0, fontSize: "1rem", lineHeight: 1.6, color: "var(--ink-dark)" }}>
            {celebration.sweetWishAfterBlow}
          </p>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "4px" }}>
        {candlesLit ? (
          <button type="button" className="btn-blush" onClick={handleBlowCandles}>
            <Flame size={18} aria-hidden="true" />
            <span>{celebration.blowButtonLabel}</span>
          </button>
        ) : (
          <>
            <button type="button" className="btn-ivory" onClick={handleRelight}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{celebration.relightButtonLabel}</span>
            </button>
            <button
              type="button"
              className="btn-blush"
              onClick={() => {
                soundManager.playSfx("click");
                onNext();
              }}
            >
              <Sparkles size={17} aria-hidden="true" />
              <span>{celebration.continueLabel}</span>
            </button>
          </>
        )}
      </div>
    </motion.section>
  );
}

