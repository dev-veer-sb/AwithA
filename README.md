# Amrut weds Anusha: wedding invitation (React + Vite)

## Run it
    npm install
    npm run dev        # local preview
    npm run build      # creates dist/index.html (one self-contained file)

Needs Node.js 20.19 or newer.

## Music
Put your mp3 in `public/` and name it `song.mp3`, then build again.

## Change details
- Events, photos, captions, location, WhatsApp number: `src/data.js`
- Names, invitation text, families, RSVP date: `src/components/Sections.jsx`
- Lace invitation and thread: `src/components/Opening.jsx` and `Lace.jsx`; butterflies: `Butterflies.jsx`
- Calendar entry: `src/components/Countdown.jsx`
- Colours: top of `src/styles.css`

## Publish
Upload the `dist` folder to https://app.netlify.com/drop
