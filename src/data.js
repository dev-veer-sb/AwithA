// All wedding details live here. Edit this file to change text, dates or photos.
import main from './assets/main.jpg';
import steps from './assets/steps.jpg';
import picnic from './assets/picnic.jpg';
import spark from './assets/spark.jpg';
import flowers from './assets/flowers.jpg';
import palm from './assets/palm.jpg';
import beach from './assets/beach.jpg';
import car from './assets/car.jpg';
import weddingSong from './assets/song.mp3';
import lagnadaAkkiGantu from './assets/Bangle.png'
import gamesDay from './assets/Games.png'
import guggala from './assets/Guggala.png'
import beegaruYedargolludaSangeet from './assets/Sangeet.png'
import haldi from './assets/Haldi.png'
import weddingCeremonyReception from './assets/Reception.png'
import weddingMuhurtham from './assets/Muhurtham.png'



// card / polaroid = which part of the photo stays in frame (CSS object-position)
export const PHOTOS = {
  main: { src: main, card: '50% 45%', polaroid: '50% 50%' },
  steps: { src: steps, card: '50% 50%', polaroid: '50% 50%' },
  picnic: { src: picnic, card: '50% 60%', polaroid: '50% 50%' },
  spark: { src: spark, card: '50% 68%', polaroid: '50% 75%' },
  flowers: { src: flowers, card: '50% 40%', polaroid: '50% 40%' },
  palm: { src: palm, card: '25% 50%', polaroid: '22% 50%' },
  beach: { src: beach, card: '50% 88%', polaroid: '50% 85%' },
  car: { src: car, card: '40% 50%', polaroid: '56% 50%' },
};

export const EVENT_PHOTOS = {
  lagnadaAkkiGantu: {
    src: lagnadaAkkiGantu,
    card: '50% 50%',
    polaroid: '50% 50%',
  },
  gamesDay: {
    src: gamesDay,
    card: '50% 60%',
    polaroid: '50% 50%',
  },
  guggala: {
    src: guggala,
    card: '50% 68%',
    polaroid: '50% 75%',
  },
  beegaruYedargolludaSangeet: {
    src: beegaruYedargolludaSangeet,
    card: '50% 40%',
    polaroid: '50% 40%',
  },
  haldi: {
    src: haldi,
    card: '25% 50%',
    polaroid: '22% 50%',
  },
  weddingMuhurtham: {
    src: weddingMuhurtham,
    card: '50% 40%',
    polaroid: '50% 85%',
  },
  weddingCeremonyReception: {
    src: weddingCeremonyReception,
    card: '40% 50%',
    polaroid: '56% 50%',
  },
};

export const STORY = [
  ['steps', 'Where it all began'],
  ['picnic', 'Blessings & laughter'],
  ['spark', 'Golden moments'],
  ['flowers', 'Our first dance'],
  ['palm', 'Forever starts here'],
  ['beach', 'Just us'],
  ['car', 'Ready for the ride'],
];

export const VENUE = { lat: '15.416104942577185', lng: '75.62975808650808' };
export const WHATSAPP = '919448231825';
export const MUHURTHAM = new Date('2026-12-28T09:00:00+05:30').getTime();



export const SONG_SOURCES = [
  weddingSong,
  'https://drive.usercontent.google.com/download?id=17EQTgggrom8pOHCHkezLUCPE-zzIOIZP&export=download',
];

const e = (name, date, time, venue, dress, color, photo) => ({ name, date, time, venue, dress, color, photo });

export const EVENTS = [
  e('Lagnada Akki Gantu / Bangle Function', 'Thursday, 24 December 2026', '9:00 AM', 'Vimala home, Gadag',
    ['Women – Irkal Sarees', 'Men – White Shirts'], '#6f6a3f', 'lagnadaAkkiGantu'),
  e('Games Day', 'Friday, 25 December 2026', '4:00 PM', 'Vimala home, Gadag',
    ['No formal dress code; fun games and activities.'], '#8a5f3c', 'gamesDay'),
  e('Guggala', 'Saturday, 26 December 2026', '6:00 AM', 'Vimala home to Veerabadreswara temple, Gadag',
    ['Women – Any Traditional Sarees', 'Men – White Lungi and White Shirt'], '#9c4f36', 'guggala'),
  e('Beegaru Yedargolluda & Sangeet Function', 'Sunday, 27 December 2026', '4:00 PM', 'SBS Garden, Gadag',
    ['Men – Blazers, Suits, Indo-Western Kurtas or any Dark-Coloured Outfit', 'Women – Indo-Western Outfits, Dark-Coloured Sarees or Lehengas'], '#6e4655', 'beegaruYedargolludaSangeet'),
  e('Haldi Function', 'Sunday, 27 December 2026', 'Night', 'SBS Garden, Gadag',
    ['Men & Women – Yellow Outfits or Yellow Sarees'], '#93701f', 'haldi'),
  e('Wedding Muhurtham', 'Monday, 28 December 2026', '9:00 AM', 'SBS Garden, Mundargi Road, Gadag',
    ['Men – White Kurta Pyjama or Full White Traditional Outfit', 'Women – Paithani Sarees or White Sarees with Nath'], '#6b4226', 'weddingMuhurtham'),
  e('Wedding Ceremony & Reception', 'Monday, 28 December 2026', '12:00 PM', 'SBS Garden, Mundargi Road, Gadag',
    ['Men – Jodhpuri, Sherwani or any Grand Traditional Outfit', 'Women – Grand Sarees'], '#3f2616', 'weddingCeremonyReception'),
];
