import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircleHeart, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { soundManager } from "../utils/soundManager";

export default function Page7Dialogues({ onNext, reducedMotion }) {
  const { dialogues } = birthdayContent;
  // Reveal first 2 initially, and let the button pop in the rest & spotlight!
  const [revealedCount, setRevealedCount] = useState(2);
  const [spotlightId, setSpotlightId] = useState(dialogues.items[0]?.id || null);

  const allRevealed = revealedCount >= dialogues.items.length;

  const handleRevealNext = () => {
    soundManager.playSfx("pop");
    if (!allRevealed) {
      const nextCount = revealedCount + 1;
      setRevealedCount(nextCount);
      setSpotlightId(dialogues.items[nextCount - 1].id);
    } else {
      const randomItem =
        dialogues.items[Math.floor(Math.random() * dialogues.items.length)];
      setSpotlightId(randomItem.id);
    }
  };

  const visibleItems = dialogues.items.slice(0, revealedCount);

  return (
    <motion.section
      aria-labelledby="page7-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        textAlign: "center",
      }}
    >
      <div>
        <h1
          id="page7-heading"
          className="font-script"
          style={{ margin: 0, fontSize: "clamp(2.3rem, 5vw, 3.45rem)", color: "var(--ink-dark)" }}
        >
          {dialogues.heading}
        </h1>
        <p
          className="font-serif"
          style={{
            margin: "6px 0 0",
            fontSize: "clamp(1.1rem, 2.2vw, 1.32rem)",
            fontStyle: "italic",
            color: "var(--ink-muted)",
            maxWidth: "560px",
          }}
        >
          {dialogues.subtitle}
        </p>
      </div>

      {/* Interactive Reveal Button */}
      <button
        type="button"
        className="btn-ivory"
        onClick={handleRevealNext}
        style={{
          borderColor: "var(--pink-400)",
          background: "linear-gradient(180deg, #FFFFFF 0%, #FFF1F6 100%)",
          padding: "12px 24px",
        }}
      >
        <MessageCircleHeart size={18} color="#D86487" aria-hidden="true" />
        <span>
          {allRevealed ? dialogues.allRevealedLabel : dialogues.revealButtonLabel}
        </span>
      </button>

      {/* Speech Bubbles, Chat Cards & Quote Stickers */}
      <div
        aria-live="polite"
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "18px",
          marginTop: "6px",
        }}
      >
        {visibleItems.map((item, idx) => {
          const isSpotlight = spotlightId === item.id;
          const tilts = [-2.5, 2, -1.5, 2.5, -1];
          const tilt = tilts[idx % tilts.length];

          return (
            <motion.div
              key={item.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88, y: 12 }}
              animate={{
                opacity: 1,
                scale: isSpotlight && !reducedMotion ? 1.03 : 1,
                y: 0,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="paper-card"
              style={{
                padding: "20px 18px",
                textAlign: "left",
                position: "relative",
                transform: `rotate(${tilt}deg)`,
                background:
                  item.style === "chat"
                    ? "linear-gradient(145deg, #FFE8F0 0%, #FFFDFB 100%)"
                    : "#FFFFFF",
                borderColor: isSpotlight ? "var(--pink-400)" : "var(--pink-200)",
                borderWidth: isSpotlight ? "2.5px" : "1.5px",
                boxShadow: isSpotlight ? "var(--shadow-lift)" : "var(--shadow-paper)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "10px",
                }}
              >
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: "999px",
                    background: "var(--pink-100)",
                    color: "var(--dusty-rose)",
                    fontSize: "0.76rem",
                    fontWeight: 700,
                  }}
                >
                  {item.tag}
                </span>
                <span style={{ fontSize: "1.3rem" }} aria-hidden="true">
                  {item.emoji}
                </span>
              </div>

              <p
                className={item.style === "quote" ? "font-serif" : "font-hand"}
                style={{
                  margin: 0,
                  fontSize: item.style === "quote" ? "1.35rem" : "1.5rem",
                  fontStyle: item.style === "quote" ? "italic" : "normal",
                  lineHeight: 1.35,
                  color: "var(--ink-dark)",
                }}
              >
                “{item.text}”
              </p>

              {/* Cute Speech Bubble Tail */}
              {item.style === "speech" && (
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-10px",
                    left: "26px",
                    width: "18px",
                    height: "18px",
                    background: "#FFFFFF",
                    borderRight: `1.5px solid ${isSpotlight ? "var(--pink-400)" : "var(--pink-200)"}`,
                    borderBottom: `1.5px solid ${isSpotlight ? "var(--pink-400)" : "var(--pink-200)"}`,
                    transform: "rotate(45deg)",
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      <div style={{ marginTop: "10px" }}>
        <button
          type="button"
          className="btn-blush"
          onClick={() => {
            soundManager.playSfx("click");
            onNext();
          }}
        >
          <Sparkles size={17} aria-hidden="true" />
          <span>{dialogues.continueLabel}</span>
        </button>
      </div>
    </motion.section>
  );
}

