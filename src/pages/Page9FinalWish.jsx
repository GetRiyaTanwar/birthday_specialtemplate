import React from "react";
import { motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { FloralCluster, GoldBinderClip, PartyPetSVG } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";
import { fireBirthdayConfetti } from "../utils/confettiBurst";

export default function Page9FinalWish({ onReplay, reducedMotion }) {
  const { finalWish, bestFriend } = birthdayContent;

  return (
    <motion.section
      aria-labelledby="page9-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px",
      }}
    >
      {/* Open 2-Page Scrapbook Journal Spread (inspired by Reference Image 11!) */}
      <div
        className="journal-spread"
        style={{
          width: "min(920px, 100%)",
          padding: "clamp(22px, 3.5vw, 38px)",
        }}
      >
        <div className="journal-spine" aria-hidden="true" />

        {/* Gold Binder Clips on left & right edges */}
        <GoldBinderClip
          size={52}
          style={{
            position: "absolute",
            left: "-22px",
            top: "50%",
            transform: "translateY(-50%) rotate(-90deg)",
            zIndex: 5,
          }}
        />
        <GoldBinderClip
          size={52}
          style={{
            position: "absolute",
            right: "-22px",
            top: "50%",
            transform: "translateY(-50%) rotate(90deg)",
            zIndex: 5,
          }}
        />

        {/* LEFT JOURNAL PAGE */}
        <div
          style={{
            padding: "8px clamp(8px, 2vw, 24px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            position: "relative",
          }}
        >
          {/* Magazine Cutout Stickers */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{
                padding: "5px 12px",
                background: "#FFE1EA",
                border: "1.5px solid #EA84A2",
                borderRadius: "8px",
                fontFamily: "var(--font-hand)",
                fontSize: "1.18rem",
                fontWeight: 700,
                color: "var(--ink-dark)",
                transform: "rotate(-3deg)",
              }}
            >
              {finalWish.mainCharacterSticker} ✨
            </span>
            <span
              className="font-script"
              style={{
                padding: "4px 14px",
                background: "#FFFDFB",
                border: "1.5px solid #E4C18A",
                borderRadius: "999px",
                fontSize: "1.35rem",
                color: "var(--dusty-rose)",
                transform: "rotate(2deg)",
              }}
            >
              {finalWish.birthdayGirlSticker}
            </span>
          </div>

          {/* Framed Final Photograph */}
          <div
            className="frame-polaroid"
            style={{ width: "min(240px, 74vw)", transform: "rotate(-2.5deg)" }}
          >
            <div
              className="washi-tape"
              style={{ top: "-10px", left: "50%", transform: "translateX(-50%) rotate(3deg)" }}
            />
            <img
              src={finalWish.photo.src}
              alt={finalWish.photo.caption}
              style={{
                width: "100%",
                aspectRatio: finalWish.photo.aspectRatio || "1 / 1",
                objectFit: "cover",
                objectPosition: finalWish.photo.objectPosition || "center",
                borderRadius: "4px",
                display: "block",
              }}
            />
            <p
              className="font-hand"
              style={{
                margin: "10px 0 0",
                textAlign: "center",
                fontSize: "1.22rem",
                color: "var(--ink-dark)",
              }}
            >
              {finalWish.photo.caption}
            </p>
          </div>

          {/* Scrapbook Quote Note Cards */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width: "100%",
              maxWidth: "320px",
            }}
          >
            <div
              className="paper-card"
              style={{
                padding: "10px 14px",
                background: "#FFF7F9",
                transform: "rotate(-1.5deg)",
                borderStyle: "dashed",
              }}
            >
              <p className="font-serif" style={{ margin: 0, fontStyle: "italic", fontSize: "1rem" }}>
                “{finalWish.noteCardTop}”
              </p>
            </div>
            <div
              className="paper-card"
              style={{
                padding: "10px 14px",
                background: "#FFFFFF",
                transform: "rotate(1.5deg)",
                borderColor: "var(--gold-main)",
              }}
            >
              <p className="font-serif" style={{ margin: 0, fontStyle: "italic", fontSize: "1rem" }}>
                “{finalWish.noteCardBottom}”
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT JOURNAL PAGE */}
        <div
          style={{
            padding: "8px clamp(8px, 2vw, 24px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "16px",
            position: "relative",
          }}
        >
          <FloralCluster size={88} />

          <h1
            id="page9-heading"
            className="font-script"
            style={{
              margin: 0,
              fontSize: "clamp(1.95rem, 4vw, 2.75rem)",
              lineHeight: 1.2,
              color: "var(--ink-dark)",
            }}
          >
            {finalWish.heading}
          </h1>

          <p
            className="font-serif"
            style={{
              margin: 0,
              fontSize: "1.18rem",
              lineHeight: 1.65,
              color: "var(--ink-dark)",
              maxWidth: "380px",
              padding: "12px 14px",
              borderRadius: "12px",
              background: "rgba(255, 225, 234, 0.25)",
            }}
          >
            {finalWish.heartfeltWish}
          </p>

          <p
            className="font-hand"
            style={{
              margin: 0,
              fontSize: "1.75rem",
              fontWeight: 700,
              color: "var(--dusty-rose)",
            }}
          >
            {finalWish.closingLine}
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <PartyPetSVG variant="puppy" size={82} />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "4px",
              }}
            >
              <span className="font-hand" style={{ fontSize: "1.2rem", color: "var(--ink-muted)" }}>
                Happy Birthday, {bestFriend.name}!
              </span>
              <button
                type="button"
                className="btn-ivory"
                style={{ padding: "6px 14px", minHeight: "36px", fontSize: "0.85rem" }}
                onClick={() => {
                  soundManager.playSfx("confetti");
                  fireBirthdayConfetti({ reducedMotion, intensity: "big" });
                }}
              >
                <Sparkles size={15} color="#D86487" aria-hidden="true" />
                <span>Shower More Confetti</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Replay Button */}
      <button
        type="button"
        className="btn-blush"
        onClick={() => {
          soundManager.playSfx("magicOpen");
          onReplay();
        }}
      >
        <RotateCcw size={17} aria-hidden="true" />
        <span>{finalWish.replayLabel}</span>
        <Heart size={16} fill="#FFFFFF" aria-hidden="true" />
      </button>
    </motion.section>
  );
}

