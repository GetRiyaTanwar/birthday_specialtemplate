import confetti from "canvas-confetti";

const PINK_WHITE_GOLD = ["#FFD1DF", "#F7A6BE", "#EA84A2", "#FFFFFF", "#E4C18A", "#FFE4EC"];

export function fireBirthdayConfetti({ reducedMotion = false, intensity = "medium" } = {}) {
  if (reducedMotion) return;

  const count = intensity === "big" ? 110 : intensity === "small" ? 40 : 75;

  confetti({
    particleCount: count,
    spread: intensity === "big" ? 85 : 65,
    origin: { y: 0.6 },
    colors: PINK_WHITE_GOLD,
    disableForReducedMotion: true,
  });

  if (intensity === "big") {
    setTimeout(() => {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors: PINK_WHITE_GOLD,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors: PINK_WHITE_GOLD,
        disableForReducedMotion: true,
      });
    }, 180);
  }
}

