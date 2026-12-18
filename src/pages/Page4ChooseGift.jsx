import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, PartyPopper, RotateCcw, Sparkles, X } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { soundManager } from "../utils/soundManager";
import { fireBirthdayConfetti } from "../utils/confettiBurst";

function GiftIllustration({ type }) {
  if (type === "envelope") {
    return (
      <svg viewBox="0 0 150 120" width="136" height="108" aria-hidden="true">
        <rect x="14" y="24" width="122" height="82" rx="10" fill="#FFE6EE" stroke="#E88CA5" strokeWidth="2.5" />
        <path d="M14 28 L75 72 L136 28" fill="#FFD1DF" stroke="#E88CA5" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M75 56c5-8 16-6 16 3 0 9-16 17-16 17s-16-8-16-17c0-9 11-11 16-3z" fill="#D86487" />
      </svg>
    );
  }
  if (type === "bouquet") {
    return (
      <svg viewBox="0 0 150 130" width="136" height="118" aria-hidden="true">
        <polygon points="44,58 106,58 86,118 64,118" fill="#FFFDFB" stroke="#E88CA5" strokeWidth="2.5" />
        <path d="M54 84 Q75 94 96 84" fill="none" stroke="#EA84A2" strokeWidth="4" />
        <circle cx="56" cy="44" r="16" fill="#FFC7D8" stroke="#EA84A2" strokeWidth="2" />
        <circle cx="94" cy="44" r="16" fill="#FFE4EC" stroke="#EA84A2" strokeWidth="2" />
        <circle cx="75" cy="30" r="18" fill="#F7A6BE" stroke="#D86487" strokeWidth="2" />
        <circle cx="75" cy="52" r="14" fill="#FFFDFB" stroke="#F4B2C7" strokeWidth="2" />
        <circle cx="75" cy="30" r="5" fill="#E4C18A" />
      </svg>
    );
  }
  if (type === "polaroids") {
    return (
      <svg viewBox="0 0 150 125" width="136" height="114" aria-hidden="true">
        <g transform="rotate(-10 60 65)">
          <rect x="22" y="20" width="64" height="78" rx="4" fill="#FFFFFF" stroke="#E88CA5" strokeWidth="2" />
          <rect x="29" y="27" width="50" height="50" fill="#FFE6EE" />
        </g>
        <g transform="rotate(8 92 65)">
          <rect x="60" y="22" width="64" height="78" rx="4" fill="#FFFFFF" stroke="#D86487" strokeWidth="2" />
          <rect x="67" y="29" width="50" height="50" fill="#FFD1DF" />
          <path d="M92 48c4-6 12-5 12 2 0 7-12 13-12 13s-12-6-12-13c0-7 8-8 12-2z" fill="#D86487" />
        </g>
      </svg>
    );
  }
  // stacked giftbox
  return (
    <svg viewBox="0 0 150 130" width="136" height="118" aria-hidden="true">
      <rect x="28" y="68" width="94" height="48" rx="8" fill="#F7A6BE" stroke="#D86487" strokeWidth="2.5" />
      <rect x="68" y="68" width="14" height="48" fill="#FFFDFB" />
      <rect x="42" y="34" width="66" height="36" rx="7" fill="#FFE1EA" stroke="#E88CA5" strokeWidth="2.5" />
      <rect x="69" y="34" width="12" height="36" fill="#E4C18A" />
      <path d="M75,34 C56,16 46,30 66,34 C46,38 56,52 75,34 Z" fill="#E4C18A" />
      <path d="M75,34 C94,16 104,30 84,34 C104,38 94,52 75,34 Z" fill="#E4C18A" />
    </svg>
  );
}

export default function Page4ChooseGift({ onNext, onJumpToPage, onReplay, reducedMotion }) {
  const { chooseGift } = birthdayContent;
  const [selectedGift, setSelectedGift] = useState(null);
  const [openedIds, setOpenedIds] = useState([]);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedGift) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedGift]);

  // Safari fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) setSelectedGift(null);
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleOpenGift = (gift) => {
    const nextOpened = openedIds.includes(gift.id)
      ? openedIds
      : [...openedIds, gift.id];
    const isCelebrationGift =
      gift.id === "gift-3" || nextOpened.length === chooseGift.gifts.length;

    if (isCelebrationGift) {
      soundManager.playSfx("giftOpen");
      setTimeout(() => soundManager.playSfx("celebration"), 160);
      fireBirthdayConfetti({ reducedMotion, intensity: "big" });
    } else {
      soundManager.playSfx("giftOpen");
      fireBirthdayConfetti({ reducedMotion, intensity: "small" });
    }

    setSelectedGift(gift);
    setOpenedIds(nextOpened);
  };

  const allOpened = openedIds.length === chooseGift.gifts.length;
  const gift3Opened = openedIds.includes("gift-3");

  const handleCloseModal = () => {
    soundManager.playSfx("click");
    setSelectedGift(null);
  };

  return (
    <motion.section
      aria-labelledby="page4-heading"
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
        id="page4-heading"
        className="font-script"
        style={{
          margin: 0,
          fontSize: "clamp(2.3rem, 5vw, 3.5rem)",
          color: "var(--ink-dark)",
        }}
      >
        {chooseGift.heading}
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
        {chooseGift.subtitle}
      </p>

      {/* Gift Grid (inspired by Reference Image 7: Ribbon-labeled gifts) */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "22px",
          marginTop: "8px",
        }}
      >
        {chooseGift.gifts.map((gift, idx) => {
          const isOpened = openedIds.includes(gift.id);
          return (
            <motion.button
              key={gift.id}
              type="button"
              onClick={() => handleOpenGift(gift)}
              whileHover={reducedMotion ? undefined : { y: -6, scale: 1.02 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="paper-card"
              style={{
                padding: "24px 16px 22px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "14px",
                position: "relative",
                background: isOpened
                  ? "linear-gradient(180deg, #FFFFFF 0%, #FFF4F8 100%)"
                  : "#FFFFFF",
              }}
            >
              {isOpened && (
                <span
                  style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "3px 9px",
                    borderRadius: "999px",
                    background: "var(--pink-100)",
                    color: "var(--dusty-rose)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  <Check size={12} aria-hidden="true" />
                  Opened
                </span>
              )}

              <GiftIllustration type={gift.iconType} />

              <span className="ribbon-banner">{gift.bannerLabel}</span>

              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "1.02rem",
                    color: "var(--ink-dark)",
                    marginBottom: "4px",
                  }}
                >
                  {gift.title}
                </div>
                <div style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
                  {gift.shortDesc}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Continue & Celebration Replay Actions */}
      {(allOpened || gift3Opened) && (
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="paper-card"
          style={{
            padding: "14px 22px",
            background: "linear-gradient(180deg, #FFFFFF 0%, #FFF2F6 100%)",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <PartyPopper size={18} color="#D86487" aria-hidden="true" />
          <span className="font-hand" style={{ fontSize: "1.3rem", color: "var(--ink-dark)", fontWeight: 700 }}>
            {allOpened
              ? chooseGift.allUnwrappedMessage || "Yayyy!! All gifts unwrapped! Happy Birthday! 🎉"
              : "Gift 3 unwrapped! Ready for more or replay from the start? 🎉"}
          </span>
        </motion.div>
      )}

      <div style={{ marginTop: "4px", display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          type="button"
          className="btn-blush"
          onClick={() => {
            soundManager.playSfx("click");
            onNext();
          }}
        >
          <Sparkles size={17} aria-hidden="true" />
          <span>{chooseGift.continueLabel}</span>
        </button>

        {(allOpened || gift3Opened) && onReplay && (
          <button
            type="button"
            className="btn-ivory"
            onClick={() => {
              soundManager.playSfx("magicOpen");
              fireBirthdayConfetti({ reducedMotion, intensity: "big" });
              onReplay();
            }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>{chooseGift.replaySurpriseLabel}</span>
          </button>
        )}
      </div>

      {/* Accessible Native <dialog> Gift Reveal Modal */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="gift-modal-title"
        className="scrapbook-dialog"
        onClose={() => setSelectedGift(null)}
      >
        {selectedGift && (
          <div
            className="paper-card"
            style={{
              padding: "28px 24px",
              width: "min(520px, 90vw)",
              textAlign: "center",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close gift reveal"
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1.5px solid var(--pink-200)",
                background: "#FFFDFB",
                color: "var(--ink-dark)",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <X size={18} />
            </button>

            <span className="ribbon-banner">{selectedGift.bannerLabel}</span>

            <h1
              id="gift-modal-title"
              className="font-script"
              style={{ margin: "4px 0 0", fontSize: "2.15rem", color: "var(--ink-dark)" }}
            >
              {selectedGift.revealHeading}
            </h1>

            {selectedGift.iconType === "bouquet" ? (
              <img
                src={selectedGift.image}
                alt="Red roses bouquet sticker"
                style={{
                  width: "min(230px, 68vw)",
                  height: "auto",
                  display: "block",
                  objectFit: "contain",
                  background: "transparent",
                  filter: "drop-shadow(0 10px 20px rgba(154, 86, 108, 0.22))",
                }}
              />
            ) : (
              <div
                className="frame-polaroid"
                style={{
                  width: selectedGift.id === "gift-2" ? "min(300px, 78vw)" : "min(250px, 72vw)",
                  padding: selectedGift.id === "gift-2" ? "12px 12px 16px" : "12px 12px 14px",
                  transform: selectedGift.id === "gift-2" ? "rotate(-2deg)" : undefined,
                  position: "relative",
                }}
              >
                {selectedGift.id === "gift-2" && (
                  <div
                    aria-hidden="true"
                    className="washi-tape-gingham"
                    style={{
                      top: "-10px",
                      left: "50%",
                      transform: "translateX(-50%) rotate(-3deg)",
                    }}
                  />
                )}
                <img
                  src={selectedGift.image}
                  alt={selectedGift.title}
                  style={{
                    width: "100%",
                    aspectRatio: selectedGift.id === "gift-2" ? "4 / 3" : "1 / 1",
                    objectFit: "cover",
                    objectPosition:
                      selectedGift.id === "gift-2"
                        ? "28% 30%"
                        : selectedGift.objectPosition || "center",
                    borderRadius: "4px",
                    display: "block",
                  }}
                />
                {selectedGift.id === "gift-2" && (
                  <p
                    className="font-hand"
                    style={{
                      margin: "10px 0 0",
                      fontSize: "1.2rem",
                      color: "var(--ink-dark)",
                      textAlign: "center",
                    }}
                  >
                    Our Memory 01 ♡
                  </p>
                )}
              </div>
            )}

            <p
              style={{
                margin: 0,
                fontSize: "1rem",
                lineHeight: 1.6,
                color: "var(--ink-dark)",
                maxWidth: "430px",
              }}
            >
              {selectedGift.revealBody}
            </p>

            {selectedGift.id === "gift-3" && (
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  background: "var(--pink-100)",
                  border: "1px solid var(--pink-300)",
                  color: "var(--dusty-rose)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                }}
              >
                <PartyPopper size={15} aria-hidden="true" />
                <span>
                  {allOpened
                    ? "Yay!! All 3 Gifts Unwrapped — Celebration Time! 🎉"
                    : "Birthday Celebration Unlocked! 🎉"}
                </span>
              </div>
            )}

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
              <button type="button" className="btn-ivory" onClick={handleCloseModal}>
                <ArrowLeft size={16} aria-hidden="true" />
                <span>{chooseGift.backToGiftsLabel}</span>
              </button>

              {selectedGift.jumpToPage !== null && (
                <button
                  type="button"
                  className="btn-blush"
                  onClick={() => {
                    soundManager.playSfx("click");
                    const target = selectedGift.jumpToPage;
                    setSelectedGift(null);
                    onJumpToPage(target);
                  }}
                >
                  <Sparkles size={16} aria-hidden="true" />
                  <span>{selectedGift.jumpButtonLabel}</span>
                </button>
              )}

              {selectedGift.id === "gift-3" && onReplay && (
                <button
                  type="button"
                  className="btn-ivory"
                  onClick={() => {
                    soundManager.playSfx("magicOpen");
                    fireBirthdayConfetti({ reducedMotion, intensity: "big" });
                    setSelectedGift(null);
                    onReplay();
                  }}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>{chooseGift.replaySurpriseLabel}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </motion.section>
  );
}

