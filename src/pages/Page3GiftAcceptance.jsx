import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { CuteKittenSVG, DiscoBall } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";
import { fireBirthdayConfetti } from "../utils/confettiBurst";

export default function Page3GiftAcceptance({ onNext, reducedMotion }) {
  const { giftAcceptance } = birthdayContent;
  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });

  const isSad = noClicks > 0 && !accepted;
  const kittenMood =
    noClicks === 0
      ? "gift"
      : noClicks === 1
      ? "sad-1"
      : noClicks === 2
      ? "sad-2"
      : "sad-3";
  const activeResponse =
    noClicks > 0
      ? giftAcceptance.funnyNoResponses[
          (noClicks - 1) % giftAcceptance.funnyNoResponses.length
        ]
      : null;

  const handleYes = () => {
    soundManager.playSfx("success");
    setAccepted(true);
    fireBirthdayConfetti({ reducedMotion, intensity: "medium" });
  };

  const handleNo = () => {
    soundManager.playSfx("nope");
    const nextCount = noClicks + 1;
    setNoClicks(nextCount);
    // Playful, gentle hop so it's funny without ever trapping or leaving screen
    const shifts = [
      { x: 26, y: -14 },
      { x: -32, y: 12 },
      { x: 22, y: 16 },
      { x: 0, y: 0 },
    ];
    setNoOffset(shifts[nextCount % shifts.length]);
  };

  const handleTryAgain = () => {
    soundManager.playSfx("pop");
    setNoClicks(0);
    setNoOffset({ x: 0, y: 0 });
  };

  return (
    <motion.section
      aria-labelledby="page3-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "14px",
        position: "relative",
      }}
    >
      {/* Hanging Pastel Disco Balls (inspired by Reference Image 4 & 5) */}
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          position: "absolute",
          top: "-28px",
          left: 0,
          pointerEvents: "none",
          opacity: 0.88,
        }}
      >
        <DiscoBall size={68} />
        <DiscoBall size={68} style={{ animationDelay: "0.9s" }} />
      </div>

      {!accepted ? (
        <>
          <p
            className="font-hand"
            style={{
              margin: 0,
              fontSize: "clamp(1.35rem, 2.5vw, 1.7rem)",
              color: "var(--dusty-rose)",
              fontWeight: 700,
              maxWidth: "540px",
            }}
          >
            {giftAcceptance.greeting}
          </p>

          <h1
            id="page3-heading"
            className="font-script"
            aria-live="polite"
            style={{
              margin: 0,
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              color: "var(--ink-dark)",
              lineHeight: 1.15,
            }}
          >
            {isSad ? activeResponse.heading : giftAcceptance.question}
          </h1>

          {isSad && (
            <p
              className="font-serif"
              style={{
                margin: 0,
                fontSize: "1.2rem",
                fontStyle: "italic",
                color: "var(--ink-muted)",
                maxWidth: "460px",
              }}
            >
              {activeResponse.subtext}
            </p>
          )}

          {/* Animated Kitten Character */}
          <motion.div
            key={kittenMood}
            initial={reducedMotion ? { opacity: 1 } : { scale: 0.92, opacity: 0.8 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            style={{ margin: "4px 0" }}
          >
            <CuteKittenSVG mood={kittenMood} size={235} />
          </motion.div>

          {/* Cloud YES / NO Buttons */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "6px",
              minHeight: "84px",
            }}
          >
            <button type="button" className="btn-cloud btn-cloud-yes" onClick={handleYes}>
              {giftAcceptance.yesLabel}
            </button>

            {noClicks >= 3 ? (
              <button type="button" className="btn-cloud" onClick={handleTryAgain}>
                {giftAcceptance.okayTryAgainLabel}
              </button>
            ) : (
              <motion.button
                type="button"
                className="btn-cloud btn-cloud-no"
                onClick={handleNo}
                animate={reducedMotion ? undefined : { x: noOffset.x, y: noOffset.y }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
              >
                {giftAcceptance.noLabel}
              </motion.button>
            )}
          </div>
        </>
      ) : (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="paper-card"
          style={{
            padding: "36px 28px",
            maxWidth: "540px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
            background: "linear-gradient(180deg, #FFFFFF 0%, #FFF1F6 100%)",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "12px",
              borderRadius: "50%",
              background: "var(--pink-100)",
              color: "var(--dusty-rose)",
            }}
          >
            <Heart size={34} fill="#EA84A2" color="#D86487" />
          </div>
          <h1
            id="page3-heading"
            className="font-script"
            style={{ margin: 0, fontSize: "clamp(2.1rem, 4.5vw, 3rem)", color: "var(--ink-dark)" }}
          >
            {giftAcceptance.yesSuccessTitle}
          </h1>
          <p
            className="font-serif"
            style={{ margin: 0, fontSize: "1.25rem", fontStyle: "italic", color: "var(--ink-muted)" }}
          >
            {giftAcceptance.yesSuccessSubtitle}
          </p>
          <button
            type="button"
            className="btn-blush"
            onClick={() => {
              soundManager.playSfx("click");
              onNext();
            }}
          >
            <Sparkles size={18} aria-hidden="true" />
            <span>{giftAcceptance.continueAfterYesLabel}</span>
          </button>
        </motion.div>
      )}
    </motion.section>
  );
}

