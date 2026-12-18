/**
 * ============================================================================
 * BIRTHDAY SURPRISE TEMPLATE — DEFAULT CONTENT & CONFIG
 * ============================================================================
 * This file contains generic template placeholders safe to commit to Git.
 *
 * To personalize privately without pushing personal messages or photos to Git:
 * 1. Copy `src/data/birthdayContent.local.example.js` -> `src/data/birthdayContent.local.js`
 * 2. Drop your photos into `public/assets/personal/`
 * 3. Edit `src/data/birthdayContent.local.js` (gitignored automatically!)
 *
 * Or edit this file directly if you want your changes committed.
 * ============================================================================
 */

export const defaultBirthdayContent = {
  bestFriend: {
    name: "[BEST FRIEND'S NAME]",
    shortName: "Bestie",
    badgeLabel: "BIRTHDAY GIRL",
    birthdayTag: "Birthday Girl",
    pageTitle: "Happy Birthday Bestie ♡",
  },

  audio: {
    bgMusic: "/assets/audio/bg-music.wav",
    magicOpen: "/assets/audio/magic-open.wav",
    click: "/assets/audio/click.wav",
    pop: "/assets/audio/pop.wav",
    envelopeOpen: "/assets/audio/envelope-open.wav",
    giftOpen: "/assets/audio/gift-open.wav",
    celebration: "/assets/audio/celebration.wav",
    confetti: "/assets/audio/confetti.wav",
    success: "/assets/audio/success.wav",
    nope: "/assets/audio/nope.wav",
  },

  // PAGE 1: OPENING / WELCOME SCREEN
  opening: {
    collageLetters: "HAPPY BIRTHDAY",
    heading: "A Little Surprise for Someone Special...",
    subtitle: "Someone has prepared something for you. Are you ready?",
    ctaLabel: "OPEN YOUR SURPRISE ♡",
    heroPhoto: {
      src: "/assets/images/hero-friend.svg",
      placeholderTag: "[HERO_FRIEND_PHOTO]",
      alt: "Framed birthday portrait of your best friend",
      stickerLabel: "BIRTHDAY GIRL",
      objectPosition: "center center",
    },
  },

  // PAGE 2: BIRTHDAY CELEBRATION SCREEN
  celebration: {
    blowHeading: "Blow out the Candles !!!",
    afterBlowHeading: "Yay!! Happy Birthdayyy ♡",
    greetingTitle: "HAPPIEST BIRTHDAY, [BEST FRIEND'S NAME]!",
    subtitle:
      "Make a wish, take a deep breath, and celebrate the sweetest soul ever!",
    wishInputPlaceholder: "Type a secret birthday wish here (optional)...",
    clickHint: "Click on the cake or press the button below",
    blowButtonLabel: "Blow Out Candles ✨",
    relightButtonLabel: "Light Candles Again",
    sweetWishAfterBlow:
      "[ADD YOUR BIRTHDAY WISH HERE — Wishing you endless giggles, dreamy adventures, and the softest, happiest year ahead!]",
    continueLabel: "Accept Your Birthday Gift →",
  },

  // PAGE 3: CUTE INTERACTIVE GIFT ACCEPTANCE (YES / NO)
  giftAcceptance: {
    greeting: "Heyyy birthday girl! I have a little surprise for you!",
    question: "Will you accept your birthday gift?",
    yesLabel: "YES, OF COURSE!",
    noLabel: "NOPE!",
    okayTryAgainLabel: "OKAY, LET ME TRY AGAIN ♡",
    yesSuccessTitle: "YAYYY! I knew you would say yes!",
    yesSuccessSubtitle:
      "Come see all the little treasures waiting just for you ♡",
    continueAfterYesLabel: "Choose Your Gifts →",
    funnyNoResponses: [
      {
        heading: "Please try again 🥺",
        subtext:
          "Wait—are you sure?! This little kitten dressed up in a party hat just for you!",
      },
      {
        heading: "Excuse me, birthday girl?!",
        subtext:
          "No refunds on best-friend love! Even the birthday balloons are looking sad right now.",
      },
      {
        heading: "Nice try, birthday girl!",
        subtext:
          "That button is strictly decorative at this point. Go click YES already ♡",
      },
      {
        heading: "Okay fine, last chance...",
        subtext:
          "Accept the gift or I'm eating all your birthday cake myself!",
      },
    ],
  },

  // PAGE 4: CHOOSE YOUR GIFT SCREEN
  chooseGift: {
    heading: "Yay! Choose your gift",
    subtitle:
      "Tap any ribbon-wrapped gift to peek inside — you can open all three!",
    backToGiftsLabel: "Back to Gifts",
    replaySurpriseLabel: "Replay Surprise ↺",
    allUnwrappedMessage:
      "Yayyy!! All 3 gifts unwrapped! Happy Birthday! 🎉",
    continueLabel: "Open Your Birthday Letter →",
    gifts: [
      {
        id: "gift-1",
        bannerLabel: "Gift 1",
        title: "A Little Surprise",
        shortDesc: "Bouquet & sweetest wishes",
        iconType: "bouquet",
        image: "/assets/images/gift-red-roses-sticker.png",
        placeholderTag: "[GIFT_1_SURPRISE_PHOTO]",
        revealHeading: "Some flowers for you!! 🌹",
        revealBody:
          "[CUSTOMIZE GIFT 1 MESSAGE HERE — A virtual bouquet of roses and baby's breath for the prettiest soul, plus an extra hug redeemable anytime!]",
        jumpToPage: null,
        jumpButtonLabel: null,
      },
      {
        id: "gift-2",
        bannerLabel: "Gift 2",
        title: "A Memory From Our Friendship",
        shortDesc: "Polaroids & our favorite moments",
        iconType: "polaroids",
        image: "/assets/images/our-memory-01.svg",
        placeholderTag: "[OUR_MEMORY_01]",
        revealHeading: "A Little Time Capsule ♡",
        revealBody:
          "[CUSTOMIZE GIFT 2 MESSAGE HERE — Every photo with you turns into my favorite memory. Ready to flip through our scrapbook together?]",
        jumpToPage: 5,
        jumpButtonLabel: "Jump to Photo Scrapbook",
      },
      {
        id: "gift-3",
        bannerLabel: "Gift 3",
        title: "A Special Birthday Letter",
        shortDesc: "Sealed with a pink wax heart",
        iconType: "envelope",
        image: "/assets/images/friend-photo-01.svg",
        placeholderTag: "[GIFT_3_LETTER_PREVIEW]",
        revealHeading: "Sealed With Love 💌",
        revealBody:
          "[CUSTOMIZE GIFT 3 MESSAGE HERE — I wrote down everything I appreciate about you in a little handwritten-style letter just for your birthday.]",
        jumpToPage: 4,
        jumpButtonLabel: "Open the Letter Now",
      },
    ],
  },

  // PAGE 5: THE PERSONAL BIRTHDAY LETTER
  letter: {
    heading: "A Letter For You",
    closedPrompt: "Tap the wax heart seal to unseal & unfold your letter",
    envelopeFrontTo: "To: [BEST FRIEND'S NAME]",
    envelopeFrontFrom: "With love ♡",
    salutation: "My Dearest [BEST FRIEND'S NAME],",
    paragraphs: [
      "[WRITE YOUR PERSONAL BIRTHDAY MESSAGE HERE]",
      "[ADD A SPECIAL MEMORY HERE]",
      "[ADD A HEARTFELT PARAGRAPH HERE]",
      "[ADD YOUR CLOSING MESSAGE HERE]",
    ],
    signature: "Always cheering for you,\n[YOUR NAME HERE] ♡",
    sidePhotos: [
      {
        src: "/assets/images/friend-photo-01.svg",
        placeholderTag: "[FRIEND_PHOTO_01]",
        caption: "Pretty birthday girl ♡",
        tilt: -4,
      },
      {
        src: "/assets/images/our-memory-01.svg",
        placeholderTag: "[OUR_MEMORY_01]",
        caption: "Us being iconic",
        tilt: 5,
      },
    ],
    continueLabel: "Explore Our Scrapbook →",
  },

  // PAGE 6: OUR FRIENDSHIP MEMORIES / PHOTO SCRAPBOOK
  scrapbook: {
    heading: "Our Friendship Scrapbook",
    subtitle: "Click any photo to open it up close and read the memory note ♡",
    filmstripTitle: "Core Memories Reel",
    continueLabel: "Laugh at Your Iconic Lines →",
    photos: [
      {
        id: "photo-1",
        src: "/assets/images/friend-photo-01.svg",
        placeholderTag: "[FRIEND_PHOTO_01]",
        caption: "[ADD CAPTION FOR FRIEND_PHOTO_01 — e.g. Main character energy always ✨]",
        dateLabel: "Memory #01",
        frameStyle: "polaroid",
        tilt: -3,
      },
      {
        id: "photo-2",
        src: "/assets/images/friend-photo-02.svg",
        placeholderTag: "[FRIEND_PHOTO_02]",
        caption: "[ADD CAPTION FOR FRIEND_PHOTO_02 — e.g. How is she always this cute?!]",
        dateLabel: "Memory #02",
        frameStyle: "scalloped",
        tilt: 3.5,
      },
      {
        id: "photo-3",
        src: "/assets/images/our-memory-01.svg",
        placeholderTag: "[OUR_MEMORY_01]",
        caption: "[ADD CAPTION FOR OUR_MEMORY_01 — e.g. Still laughing about this day]",
        dateLabel: "Best Day",
        frameStyle: "washi",
        tilt: -2.5,
      },
      {
        id: "photo-4",
        src: "/assets/images/our-memory-02.svg",
        placeholderTag: "[OUR_MEMORY_02]",
        caption: "[ADD CAPTION FOR OUR_MEMORY_02 — e.g. Unfiltered chaos & endless tea]",
        dateLabel: "Throwback",
        frameStyle: "polaroid",
        tilt: 2.5,
      },
      {
        id: "photo-5",
        src: "/assets/images/our-favourite-picture.svg",
        placeholderTag: "[OUR_FAVOURITE_PICTURE]",
        caption: "[ADD CAPTION FOR OUR_FAVOURITE_PICTURE — e.g. My forever favorite photo of us ♡]",
        dateLabel: "All-Time Fav ♡",
        frameStyle: "gold-frame",
        tilt: -1.5,
      },
    ],
  },

  // PAGE 7: OUR INSIDE JOKES & HER ICONIC DIALOGUES
  dialogues: {
    heading: "Things Only YOU Would Say!",
    subtitle:
      "A hall of fame dedicated to your most iconic lines & our inside jokes",
    revealButtonLabel: "CLICK TO REVEAL ANOTHER ICONIC LINE",
    allRevealedLabel: "Every iconic line unlocked — click to replay a random one! ✨",
    continueLabel: "Read Final Birthday Wish →",
    items: [
      {
        id: "line-1",
        text: "[HER ICONIC DIALOGUE 01]",
        tag: "Signature Line",
        style: "speech",
        emoji: "🎀",
      },
      {
        id: "line-2",
        text: "[HER ICONIC DIALOGUE 02]",
        tag: "2 AM Text Energy",
        style: "chat",
        emoji: "💬",
      },
      {
        id: "line-3",
        text: "[HER FAVOURITE CATCHPHRASE]",
        tag: "Catchphrase",
        style: "quote",
        emoji: "✨",
      },
      {
        id: "line-4",
        text: "[OUR INSIDE JOKE]",
        tag: "Only We Know",
        style: "sticker",
        emoji: "🤭",
      },
      {
        id: "line-5",
        text: "[THAT ONE THING SHE ALWAYS SAYS]",
        tag: "Classic Her",
        style: "speech",
        emoji: "🍓",
      },
    ],
  },

  // PAGE 8: THE EXTRA SPECIAL SURPRISE (optional standalone surprise screen)
  finalSurprise: {
    heading: "The Extra Special Surprise",
    subtitle:
      "You made it to the grand finale! Tap the glowing gift box to unwrap it ♡",
    closedBoxLabel: "Tap to Unwrap Your Surprise ✨",
    revealHeading: "Ta-daaa!! Just For You! ♡",
    revealMessage:
      "[CUSTOMIZE YOUR FINAL SURPRISE HERE — Add your real-life gift reveal, dinner/outing plan, playlist link, or a special birthday promise!]",
    revealPhoto: {
      src: "/assets/images/surprise-photo.svg",
      placeholderTag: "[FINAL_SURPRISE_PHOTO]",
      caption: "[ADD CAPTION FOR YOUR FINAL SURPRISE PHOTO]",
    },
    continueLabel: "Read Final Birthday Wish →",
  },

  // PAGE 9: THE FINAL BIRTHDAY WISH (OPEN JOURNAL SPREAD)
  finalWish: {
    heading: "Here's to More Memories, More Laughter & More Years of Us!",
    closingLine: "Love you loads, birthday girl! ♡",
    mainCharacterSticker: "you are the main character",
    birthdayGirlSticker: "Birthday Girl",
    noteCardTop: "The world is a little brighter because you're in it.",
    noteCardBottom: "You have a way of making ordinary moments feel special.",
    heartfeltWish:
      "[WRITE YOUR FINAL HEARTFELT BIRTHDAY WISH HERE — Thank you for being my safe space, my favorite person to laugh with, and the brightest part of every single year.]",
    photo: {
      src: "/assets/images/final-wish-photo.svg",
      placeholderTag: "[FINAL_WISH_PHOTO]",
      caption: "Forever my favorite person ♡",
    },
    replayLabel: "Replay the Surprise ↺",
  },
};

function isPlainObject(val) {
  return typeof val === "object" && val !== null && !Array.isArray(val);
}

function mergeContent(base, override) {
  if (!isPlainObject(override)) return base;
  const result = { ...base };
  for (const key of Object.keys(override)) {
    const ovVal = override[key];
    if (isPlainObject(ovVal) && isPlainObject(base[key])) {
      result[key] = mergeContent(base[key], ovVal);
    } else if (ovVal !== undefined) {
      result[key] = ovVal;
    }
  }
  return result;
}

const localModules =
  typeof import.meta.glob === "function"
    ? import.meta.glob("./birthdayContent.local.js", { eager: true })
    : {};

const localOverride =
  Object.values(localModules)[0]?.localBirthdayContent ||
  Object.values(localModules)[0]?.default ||
  {};

export const birthdayContent = mergeContent(
  defaultBirthdayContent,
  localOverride
);
