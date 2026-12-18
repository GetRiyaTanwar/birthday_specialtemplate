/**
 * ============================================================================
 * EXAMPLE PERSONALIZED OVERRIDE FILE
 * ============================================================================
 * To customize this birthday website with your own messages and private photos:
 *
 * 1. Copy this file to:  src/data/birthdayContent.local.js
 *    (birthdayContent.local.js is gitignored so your personal notes stay private!)
 * 2. Put your photos in:  public/assets/personal/
 *    (also gitignored — reference them as "/assets/personal/your-photo.jpg")
 * 3. Edit any fields below! Only the fields you include here will override
 *    the defaults in src/data/birthdayContent.js.
 * ============================================================================
 */

export const localBirthdayContent = {
  bestFriend: {
    name: "Your Bestie's Name",
    shortName: "Bestie",
    badgeLabel: "BIRTHDAY GIRL",
    birthdayTag: "Birthday Girl",
    pageTitle: "Happy Birthday Bestie ♡",
  },

  opening: {
    heading: "A Little Surprise for Someone Special...",
    subtitle: "Someone has prepared something for you. Are you ready?",
    heroPhoto: {
      src: "/assets/personal/hero-friend.jpg",
      alt: "Framed birthday portrait",
      stickerLabel: "BIRTHDAY GIRL",
      objectPosition: "center center",
    },
  },

  celebration: {
    greetingTitle: "HAPPIEST BIRTHDAY, BESTIE!",
    sweetWishAfterBlow:
      "Wishing you endless giggles, dreamy adventures, and the happiest year ahead! ♡",
  },

  letter: {
    envelopeFrontTo: "To: My Bestie",
    salutation: "My Dearest Bestie,",
    paragraphs: [
      "Write your personal birthday message here...",
      "Add a favorite memory you share together...",
      "Add another heartfelt paragraph...",
      "Add your closing wishes!",
    ],
    signature: "Always cheering for you,\nYour Name ♡",
  },

  scrapbook: {
    photos: [
      {
        id: "photo-1",
        src: "/assets/personal/friend-photo-01.jpg",
        caption: "Your caption for photo 1 ♡",
        dateLabel: "Memory #01",
        frameStyle: "polaroid",
        tilt: -3,
      },
      // Add more photos here...
    ],
  },

  dialogues: {
    items: [
      {
        id: "line-1",
        text: "Her iconic dialogue #1!",
        tag: "Signature Line",
        style: "speech",
        emoji: "🎀",
      },
      // Add more inside jokes here...
    ],
  },

  finalWish: {
    heartfeltWish:
      "Write your final heartfelt birthday wish here! ♡",
    photo: {
      src: "/assets/personal/final-wish-photo.jpg",
      caption: "Forever my favorite person ♡",
    },
  },
};

