import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Sparkles, X, ZoomIn } from "lucide-react";
import { birthdayContent } from "../data/birthdayContent";
import { GoldBinderClip } from "../components/ScrapbookDecor";
import { soundManager } from "../utils/soundManager";

export default function Page6Scrapbook({ onNext, reducedMotion }) {
  const { scrapbook } = birthdayContent;
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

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
      if (pressedOutside && isOutside(e)) setActiveIndex(null);
    };
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const openPhoto = (idx) => {
    soundManager.playSfx("pop");
    setActiveIndex(idx);
  };

  const activePhoto = activeIndex !== null ? scrapbook.photos[activeIndex] : null;

  const getFrameClass = (frameStyle) => {
    if (frameStyle === "scalloped") return "frame-scalloped";
    if (frameStyle === "gold-frame") return "frame-gold";
    return "frame-polaroid";
  };

  return (
    <motion.section
      aria-labelledby="page6-heading"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "20px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1
          id="page6-heading"
          className="font-script"
          style={{ margin: 0, fontSize: "clamp(2.3rem, 5vw, 3.4rem)", color: "var(--ink-dark)" }}
        >
          {scrapbook.heading}
        </h1>
        <p
          className="font-serif"
          style={{
            margin: "6px 0 0",
            fontSize: "clamp(1.1rem, 2.2vw, 1.3rem)",
            fontStyle: "italic",
            color: "var(--ink-muted)",
          }}
        >
          {scrapbook.subtitle}
        </p>
      </div>

      {/* Scrapbook Layout: Photo Album Grid + Vertical Filmstrip Reel (inspired by Reference Image 10) */}
      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          gap: "28px",
        }}
      >
        {/* Main Scrapbook Photos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
            alignItems: "center",
          }}
        >
          {scrapbook.photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => openPhoto(idx)}
              whileHover={reducedMotion ? undefined : { scale: 1.03, rotate: 0 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              className={getFrameClass(photo.frameStyle)}
              style={{
                cursor: "pointer",
                transform: `rotate(${photo.tilt}deg)`,
                textAlign: "left",
                position: "relative",
                transition: "transform 0.25s ease",
              }}
            >
              {/* Washi Tape */}
              <div
                className="washi-tape"
                style={{
                  top: "-11px",
                  left: idx % 2 === 0 ? "22px" : "auto",
                  right: idx % 2 === 1 ? "22px" : "auto",
                  transform: `rotate(${idx % 2 === 0 ? -8 : 7}deg)`,
                }}
              />

              {/* Date Label Tag */}
              <span
                style={{
                  position: "absolute",
                  top: "18px",
                  right: "18px",
                  zIndex: 3,
                  padding: "3px 9px",
                  borderRadius: "999px",
                  background: "rgba(255, 253, 251, 0.92)",
                  border: "1px solid var(--pink-200)",
                  fontSize: "0.74rem",
                  fontWeight: 700,
                  color: "var(--dusty-rose)",
                }}
              >
                {photo.dateLabel}
              </span>

              <div
                style={{
                  position: "relative",
                  borderRadius: "6px",
                  overflow: "hidden",
                  background: "#FFF7F9",
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{
                    width: "100%",
                    aspectRatio: photo.aspectRatio || "1 / 1",
                    objectFit: "cover",
                    objectPosition: photo.objectPosition || "center",
                    display: "block",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    right: "8px",
                    width: "30px",
                    height: "30px",
                    borderRadius: "50%",
                    background: "rgba(255, 253, 251, 0.9)",
                    display: "grid",
                    placeItems: "center",
                    color: "var(--dusty-rose)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  }}
                >
                  <ZoomIn size={15} />
                </span>
              </div>

              <div style={{ marginTop: "10px", padding: "0 4px" }}>
                <div
                  className="font-hand"
                  style={{
                    fontSize: "1.2rem",
                    lineHeight: 1.25,
                    color: "var(--ink-dark)",
                  }}
                >
                  {photo.caption}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Mini Filmstrip Reel Strip (homage to Reference Image 10!) */}
        <div
          style={{
            position: "relative",
            margin: "12px auto 0",
            padding: "16px 20px",
            background: "#3B2229",
            borderRadius: "12px",
            border: "3px solid #E4C18A",
            boxShadow: "var(--shadow-paper)",
            maxWidth: "100%",
            overflowX: "auto",
          }}
        >
          <GoldBinderClip
            size={44}
            style={{ position: "absolute", top: "-22px", left: "24px", zIndex: 4 }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span
              className="font-hand"
              style={{
                color: "#FFE4EC",
                fontSize: "1.25rem",
                whiteSpace: "nowrap",
                paddingRight: "6px",
              }}
            >
              🎞 {scrapbook.filmstripTitle}
            </span>
            {scrapbook.photos.slice(0, 4).map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhoto(idx)}
                aria-label={`Open ${photo.placeholderTag} in lightbox`}
                style={{
                  border: "2px dashed rgba(255, 225, 234, 0.55)",
                  background: "#FFFDFB",
                  padding: "4px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  flex: "0 0 auto",
                }}
              >
                <img
                  src={photo.src}
                  alt=""
                  style={{ width: "68px", height: "68px", objectFit: "cover", display: "block", borderRadius: "4px" }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div style={{ marginTop: "6px" }}>
        <button
          type="button"
          className="btn-blush"
          onClick={() => {
            soundManager.playSfx("click");
            onNext();
          }}
        >
          <Sparkles size={17} aria-hidden="true" />
          <span>{scrapbook.continueLabel}</span>
        </button>
      </div>

      {/* Accessible Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="lightbox-title"
        className="scrapbook-dialog"
        onClose={() => setActiveIndex(null)}
      >
        {activePhoto && (
          <div
            className="paper-card"
            style={{
              padding: "22px",
              width: "min(560px, 92vw)",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              textAlign: "center",
            }}
          >
            <button
              type="button"
              onClick={() => {
                soundManager.playSfx("click");
                setActiveIndex(null);
              }}
              aria-label="Close photo lightbox"
              style={{
                position: "absolute",
                top: "12px",
                right: "12px",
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

            <span
              style={{
                padding: "4px 12px",
                borderRadius: "999px",
                background: "var(--pink-100)",
                color: "var(--dusty-rose)",
                fontSize: "0.8rem",
                fontWeight: 700,
              }}
            >
              {activePhoto.dateLabel} • {activePhoto.placeholderTag}
            </span>

            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              style={{
                width: "100%",
                maxHeight: "55dvh",
                objectFit: "contain",
                borderRadius: "12px",
                border: "2px solid var(--pink-100)",
                background: "#FFF7F9",
              }}
            />

            <h1
              id="lightbox-title"
              className="font-hand"
              style={{ margin: 0, fontSize: "1.55rem", color: "var(--ink-dark)" }}
            >
              {activePhoto.caption}
            </h1>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button
                type="button"
                className="btn-ivory"
                aria-label="Previous photo"
                onClick={() => {
                  soundManager.playSfx("click");
                  setActiveIndex((prev) =>
                    prev === 0 ? scrapbook.photos.length - 1 : prev - 1
                  );
                }}
              >
                <ChevronLeft size={18} />
                <span>Prev</span>
              </button>

              <Heart size={18} fill="#EA84A2" color="#D86487" aria-hidden="true" />

              <button
                type="button"
                className="btn-ivory"
                aria-label="Next photo"
                onClick={() => {
                  soundManager.playSfx("click");
                  setActiveIndex((prev) => (prev + 1) % scrapbook.photos.length);
                }}
              >
                <span>Next</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </motion.section>
  );
}

