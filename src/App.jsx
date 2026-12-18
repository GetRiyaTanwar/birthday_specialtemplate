import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Music,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { birthdayContent } from "./data/birthdayContent";
import { soundManager } from "./utils/soundManager";
import { fireBirthdayConfetti } from "./utils/confettiBurst";
import {
  FloatingAmbient,
  HangingStreamers,
  TornGinghamCorner,
} from "./components/ScrapbookDecor";
import Page1Opening from "./pages/Page1Opening";
import Page2Celebration from "./pages/Page2Celebration";
import Page3GiftAcceptance from "./pages/Page3GiftAcceptance";
import Page4ChooseGift from "./pages/Page4ChooseGift";
import Page5Letter from "./pages/Page5Letter";
import Page6Scrapbook from "./pages/Page6Scrapbook";
import Page7Dialogues from "./pages/Page7Dialogues";
import Page9FinalWish from "./pages/Page9FinalWish";

const PAGES = [
  { id: "opening", label: "Surprise Intro" },
  { id: "celebration", label: "Birthday Cake" },
  { id: "accept", label: "Accept Gift" },
  { id: "choose", label: "Choose a Gift" },
  { id: "letter", label: "Birthday Letter" },
  { id: "scrapbook", label: "Photo Scrapbook" },
  { id: "dialogues", label: "Iconic Lines" },
  { id: "wish", label: "Final Wish" },
];

export default function App() {
  const [pageIndex, setPageIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  });

  useEffect(() => {
    document.title = `${PAGES[pageIndex].label} | ${birthdayContent.bestFriend.pageTitle}`;
  }, [pageIndex]);

  const goToPage = (nextIdx) => {
    const clamped = Math.max(0, Math.min(PAGES.length - 1, nextIdx));
    setPageIndex(clamped);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const handleStartJourney = () => {
    soundManager.playSfx("magicOpen");
    const started = soundManager.startMusic();
    setIsMusicPlaying(started);
    fireBirthdayConfetti({ reducedMotion, intensity: "medium" });
    goToPage(1);
  };

  const handleToggleMusic = () => {
    const playing = soundManager.toggleMusic();
    setIsMusicPlaying(playing);
  };

  const handleToggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  const handleReplay = () => {
    goToPage(0);
  };

  const renderPage = () => {
    switch (pageIndex) {
      case 0:
        return <Page1Opening onStart={handleStartJourney} reducedMotion={reducedMotion} />;
      case 1:
        return (
          <Page2Celebration
            onNext={() => goToPage(2)}
            reducedMotion={reducedMotion}
          />
        );
      case 2:
        return (
          <Page3GiftAcceptance
            onNext={() => goToPage(3)}
            reducedMotion={reducedMotion}
          />
        );
      case 3:
        return (
          <Page4ChooseGift
            onNext={() => goToPage(4)}
            onJumpToPage={(idx) => goToPage(idx)}
            onReplay={handleReplay}
            reducedMotion={reducedMotion}
          />
        );
      case 4:
        return (
          <Page5Letter onNext={() => goToPage(5)} reducedMotion={reducedMotion} />
        );
      case 5:
        return (
          <Page6Scrapbook
            onNext={() => goToPage(6)}
            reducedMotion={reducedMotion}
          />
        );
      case 6:
        return (
          <Page7Dialogues
            onNext={() => goToPage(7)}
            reducedMotion={reducedMotion}
          />
        );
      case 7:
      default:
        return (
          <Page9FinalWish onReplay={handleReplay} reducedMotion={reducedMotion} />
        );
    }
  };

  return (
    <div
      className={`scrapbook-canvas ${
        reducedMotion ? "motion-reduced" : "motion-enabled"
      }`}
    >
      {/* Decorative Scrapbook Corners, Streamers & Ambient Sparkles */}
      <TornGinghamCorner position="top-left" />
      <TornGinghamCorner position="bottom-right" />
      <HangingStreamers />
      {!reducedMotion && <FloatingAmbient />}

      {/* Top Controls Bar: Navigation, Music & Reduced Motion */}
      <header className="top-controls-bar">
        <a href="#main-stage" className="visually-hidden">
          Skip to main birthday content
        </a>

        {/* Left: Back / Step Indicator */}
        <nav aria-label="Birthday journey progress" className="pill-bar">
          <button
            type="button"
            className="icon-pill-btn"
            disabled={pageIndex === 0}
            aria-label="Previous screen"
            onClick={() => {
              soundManager.playSfx("click");
              goToPage(pageIndex - 1);
            }}
            style={{
              opacity: pageIndex === 0 ? 0.4 : 1,
              cursor: pageIndex === 0 ? "default" : "pointer",
            }}
          >
            <ChevronLeft size={16} aria-hidden="true" />
            <span className="hide-xs">Back</span>
          </button>

          <div className="step-dots" role="list">
            {PAGES.map((page, idx) => (
              <div key={page.id} role="listitem">
                <button
                  type="button"
                  className="step-dot-btn"
                  aria-label={`Go to ${page.label} (Step ${idx + 1} of ${PAGES.length})`}
                  aria-current={pageIndex === idx ? "step" : undefined}
                  onClick={() => {
                    soundManager.playSfx("click");
                    goToPage(idx);
                  }}
                >
                  <span className="step-dot-inner" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="icon-pill-btn"
            disabled={pageIndex === PAGES.length - 1}
            aria-label="Next screen"
            onClick={() => {
              soundManager.playSfx("click");
              goToPage(pageIndex + 1);
            }}
            style={{
              opacity: pageIndex === PAGES.length - 1 ? 0.4 : 1,
              cursor: pageIndex === PAGES.length - 1 ? "default" : "pointer",
            }}
          >
            <span className="hide-xs">Next</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </nav>

        {/* Right: Audio & Motion Accessibility Controls */}
        <div className="pill-bar">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={handleToggleMusic}
            aria-label={isMusicPlaying ? "Pause background music" : "Play background music"}
          >
            <Music size={15} aria-hidden="true" />
            {isMusicPlaying ? (
              <Pause size={14} aria-hidden="true" />
            ) : (
              <Play size={14} aria-hidden="true" />
            )}
            <span>{isMusicPlaying ? "Pause Music" : "Play Music"}</span>
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={handleToggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? "Unmute sound effects and music" : "Mute sound effects and music"}
          >
            {isMuted ? (
              <VolumeX size={16} color="#C75B7A" aria-hidden="true" />
            ) : (
              <Volume2 size={16} aria-hidden="true" />
            )}
            <span>{isMuted ? "Muted" : "Sound On"}</span>
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={() => setReducedMotion((prev) => !prev)}
            aria-pressed={reducedMotion}
            aria-label={
              reducedMotion
                ? "Enable full scrapbook animations"
                : "Reduce motion and pause floating animations"
            }
          >
            <Sparkles size={15} aria-hidden="true" />
            <span>{reducedMotion ? "Motion: Reduced" : "Motion: On"}</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Scrapbook Stage */}
      <main id="main-stage" className="stage-main" tabIndex={-1}>
        <AnimatePresence mode="wait">
          <motion.div
            key={PAGES[pageIndex].id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            style={{ width: "100%" }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

