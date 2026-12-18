# Birthday Surprise Scrapbook — Girlie Bestie Template 🎀💖

A cute, interactive white-and-blush-pink digital scrapbook made for your **special girlie bestie** — complete with birthday cake candles to blow out, a playful gift-acceptance kitten, unwrap-able gifts, a wax-sealed letter, Polaroid memories, inside jokes, and soft background music! ✨

Clone it, add your own memories & inside jokes, and send her a digital gift she'll never forget.

## Customize in 3 Easy Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Add your personal messages & inside jokes**
   ```bash
   cp src/data/birthdayContent.local.example.js src/data/birthdayContent.local.js
   ```
   Edit `src/data/birthdayContent.local.js` with her name, your letter, captions, and iconic dialogues. *(This file is gitignored so your personal notes stay private!)*

3. **Add her photos**
   Drop your favorite photos into `public/assets/personal/` (also gitignored) and update their paths in `src/data/birthdayContent.local.js`:
   ```js
   src: "/assets/personal/hero-friend.jpg"
   ```

4. **Preview locally**
   ```bash
   npm run dev
   ```

## Deploy Your Surprise (Vercel)

Because your personal messages (`birthdayContent.local.js`) and photos (`public/assets/personal/`) stay out of Git, deploy directly from your local machine so your live link includes everything:

```bash
npm run build
npx vercel --prod
```

*(Note: If you connect this repo to GitHub auto-deploy without adding your local files, the deployed site will show the generic template placeholders instead of your personal photos.)*
