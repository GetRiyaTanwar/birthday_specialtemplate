import React, { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Heart, MailOpen, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { DiscoBall, FloralCluster, GoldBinderClip } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";

export default function Page5Letter({ onNext, reducedMotion }) {
  const { letter } = birthdayContent;
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    soundManager.playSfx("envelopeOpen");
    setIsOpen(true);
  };

  return (
    <motion.section
      aria-labelledby="page5-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
        position: "relative",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1
          id="page5-heading"
          className="font-script"
          style={{ margin: 0, fontSize: "clamp(2.2rem, 4.8vw, 3.3rem)", color: "var(--ink-dark)" }}
        >
          {letter.heading}
        </h1>
        {!isOpen && (
          <p
            className="font-serif"
            style={{ margin: "6px 0 0", fontSize: "1.2rem", fontStyle: "italic", color: "var(--ink-muted)" }}
          >
            {letter.closedPrompt}
          </p>
        )}
      </div>

      {!isOpen ? (
        /* Closed Pink Envelope with Ribbon Seal & Wax Heart */
        <motion.button
          type="button"
          onClick={handleOpenEnvelope}
          whileHover={reducedMotion ? undefined : { y: -6, scale: 1.02 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          aria-label="Open birthday letter envelope"
          style={{
            background: "transparent",
            border: "none",
            padding: "16px",
            cursor: "pointer",
            position: "relative",
            width: "min(440px, 92vw)",
          }}
        >
          <FloralCluster
            size={84}
            style={{ position: "absolute", top: "-16px", left: "-10px", zIndex: 4 }}
          />
          <FloralCluster
            size={76}
            style={{
              position: "absolute",
              bottom: "-12px",
              right: "-10px",
              transform: "scaleX(-1)",
              zIndex: 4,
            }}
          />

          <div
            style={{
              position: "relative",
              background: "linear-gradient(160deg, #FFEBF1 0%, #FFD6E4 100%)",
              border: "2px solid #EA84A2",
              borderRadius: "18px",
              padding: "44px 28px 36px",
              boxShadow: "0 18px 40px rgba(154, 86, 108, 0.2)",
              overflow: "hidden",
            }}
          >
            {/* Envelope Flap */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "115px",
                background: "linear-gradient(180deg, #FFD1DF 0%, #FFE4EC 100%)",
                clipPath: "polygon(0 0, 100% 0, 50% 96%)",
                borderBottom: "2px solid #EA84A2",
              }}
            />

            {/* Vertical Satin Ribbon */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "24px",
                background: "rgba(255, 253, 251, 0.65)",
                borderLeft: "1px dashed #E88CA5",
                borderRight: "1px dashed #E88CA5",
              }}
            />

            {/* Postage Stamp top right */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "14px",
                right: "16px",
                padding: "6px 9px",
                background: "#FFFDFB",
                border: "2px dotted #D4AF7A",
                borderRadius: "4px",
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "#A67F49",
              }}
            >
              AIR MAIL ♡
            </div>

            {/* Wax Seal Heart */}
            <div
              style={{
                position: "relative",
                zIndex: 3,
                margin: "34px auto 18px",
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #F48AA8, #C75B7A)",
                border: "3px solid #F6E7CB",
                boxShadow: "0 8px 18px rgba(130, 52, 76, 0.3)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Heart size={32} fill="#FFFDFB" color="#FFFDFB" />
            </div>

            <div
              className="font-script"
              style={{
                position: "relative",
                zIndex: 3,
                fontSize: "1.9rem",
                color: "var(--ink-dark)",
              }}
            >
              {letter.envelopeFrontTo}
            </div>
            <div
              className="font-hand"
              style={{
                position: "relative",
                zIndex: 3,
                fontSize: "1.2rem",
                color: "var(--ink-muted)",
              }}
            >
              {letter.envelopeFrontFrom}
            </div>

            <div
              style={{
                position: "relative",
                zIndex: 3,
                marginTop: "14px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "999px",
                background: "#FFFDFB",
                border: "1px solid var(--pink-300)",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "var(--dusty-rose)",
              }}
            >
              <MailOpen size={15} aria-hidden="true" />
              <span>Click to Open</span>
            </div>
          </div>
        </motion.button>
      ) : (
        /* Unfolded Lined Notepad + Tilted Polaroids (inspired by Reference Image 8) */
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45 }}
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "28px",
            alignItems: "center",
            position: "relative",
          }}
        >
          {/* Left: Torn-Edge Lined Notepad clipped with Gold Binder Clip */}
          <div style={{ position: "relative", paddingTop: "18px" }}>
            <GoldBinderClip
              size={58}
              style={{
                position: "absolute",
                top: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 5,
              }}
            />
            <div className="lined-notepad">
              <FloralCluster
                size={68}
                style={{ position: "absolute", top: "10px", right: "10px", opacity: 0.85 }}
              />
              <p
                className="font-script"
                style={{
                  margin: "0 0 14px",
                  fontSize: "1.95rem",
                  color: "var(--dusty-rose)",
                }}
              >
                {letter.salutation}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {letter.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="font-serif"
                    style={{
                      margin: 0,
                      fontSize: "1.18rem",
                      lineHeight: "32px",
                      color: para.startsWith("[") ? "#9B5268" : "var(--ink-dark)",
                      fontWeight: para.startsWith("[") ? 600 : 500,
                      background: para.startsWith("[") ? "rgba(255, 225, 234, 0.35)" : "transparent",
                      borderRadius: "6px",
                      padding: para.startsWith("[") ? "0 8px" : "0",
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <p
                className="font-hand"
                style={{
                  margin: "22px 0 0",
                  fontSize: "1.45rem",
                  color: "var(--ink-dark)",
                  whiteSpace: "pre-line",
                  textAlign: "right",
                }}
              >
                {letter.signature}
              </p>
            </div>
          </div>

          {/* Right: Tilted Taped Polaroids & Stickers */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "24px",
              position: "relative",
            }}
          >
            <DiscoBall
              size={60}
              style={{ position: "absolute", top: "-24px", right: "8px", zIndex: 4 }}
            />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "20px",
              }}
            >
              {letter.sidePhotos.map((item, idx) => (
                <div
                  key={idx}
                  className="frame-polaroid"
                  style={{
                    width: "min(220px, 72vw)",
                    transform: `rotate(${item.tilt}deg)`,
                  }}
                >
                  <div
                    className="washi-tape"
                    style={{ top: "-11px", left: "50%", transform: "translateX(-50%) rotate(-3deg)" }}
                  />
                  <img
                    src={item.src}
                    alt={item.caption}
                    style={{
                      width: "100%",
                      aspectRatio: "1 / 1",
                      objectFit: "cover",
                      objectPosition: item.objectPosition || "center",
                      borderRadius: "3px",
                      display: "block",
                    }}
                  />
                  <p
                    className="font-hand"
                    style={{
                      margin: "10px 0 0",
                      fontSize: "1.2rem",
                      textAlign: "center",
                      color: "var(--ink-dark)",
                    }}
                  >
                    {item.caption}
                  </p>
                </div>
              ))}
            </div>

            <div
              className="paper-card"
              style={{
                padding: "10px 18px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "var(--pink-50)",
              }}
            >
              <Camera size={18} color="#C75B7A" aria-hidden="true" />
              <span className="font-hand" style={{ fontSize: "1.2rem", color: "var(--ink-dark)" }}>
                Sealed with blush ribbons &amp; bestie hugs ♡
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {isOpen && (
        <div style={{ marginTop: "8px" }}>
          <button
            type="button"
            className="btn-blush"
            onClick={() => {
              soundManager.playSfx("click");
              onNext();
            }}
          >
            <Sparkles size={17} aria-hidden="true" />
            <span>{letter.continueLabel}</span>
          </button>
        </div>
      )}
    </motion.section>
  );
}

